var C=`
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
float cnoise(vec3 P){
  vec3 Pi0 = floor(P); vec3 Pi1 = Pi0 + vec3(1.0);
  Pi0 = mod(Pi0, 289.0); Pi1 = mod(Pi1, 289.0);
  vec3 Pf0 = fract(P); vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz; vec4 iz1 = Pi1.zzzz;
  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0); vec4 ixy1 = permute(ixy + iz1);
  vec4 gx0 = ixy0 / 7.0; vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
  gx0 = fract(gx0); vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5); gy0 -= sz0 * (step(0.0, gy0) - 0.5);
  vec4 gx1 = ixy1 / 7.0; vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
  gx1 = fract(gx1); vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5); gy1 -= sz1 * (step(0.0, gy1) - 0.5);
  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x); vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z); vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x); vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z); vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
  vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000), dot(g010,g010), dot(g100,g100), dot(g110,g110)));
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001), dot(g011,g011), dot(g101,g101), dot(g111,g111)));
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);
  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000,n100,n010,n110), vec4(n001,n101,n011,n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  return 2.2 * mix(n_yz.x, n_yz.y, fade_xyz.x);
}
`,R=`
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,I=`
precision highp float;
${C}
varying vec2 vUv;
uniform vec2 uResolution;
uniform sampler2D uMap;
uniform vec2  uPointer;
uniform float uActive;
uniform float uDt;
uniform float uTime;
uniform float uSize;

void main() {
  vec2 uv = vUv;
  vec2 texel = vec2(1.0) / uResolution;

  vec2 t = texel * (uDt * 16.0);
  float c1 = texture2D(uMap, uv + t).r;
  float c2 = texture2D(uMap, uv - t).r;
  float c3 = texture2D(uMap, uv + t * vec2(-1.0, 1.0)).r;
  float c4 = texture2D(uMap, uv + t * vec2(1.0, -1.0)).r;
  float faded = min(min(c1, c2), min(c3, c4)) * (1.0 - uDt * 0.35);

  float d = distance(uv, uPointer);
  d += cnoise(vec3(uv * 2.0, uTime * 0.6)) * 0.45 * uSize;
  float paint = smoothstep(uSize, uSize * 0.2, d) * uActive;

  float v = max(faded, paint);
  gl_FragColor = vec4(v, 0.0, 0.0, 1.0);
}
`,B=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uStyleA;
uniform sampler2D uStyleB;
uniform float uStyleMix;
uniform float uZoomA;
uniform float uZoomB;
uniform sampler2D uReal;
uniform sampler2D uTrail;
uniform vec2  uCover;
uniform vec2  uRealShift;
uniform float uRealZoom;
uniform vec2  uParallax;
uniform float uRevealAll;

vec2 cover(vec2 uv) { return (uv - 0.5) * uCover / 1.12 + 0.5 + uParallax; }

const float REVEAL_GRID = 24.0;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float cellVal(vec2 gc) {
  vec2 uv = (gc + 0.5) / REVEAL_GRID;
  return texture2D(uTrail, uv).r;
}

float cellOn(float v) { return step(0.5, v); }

float cellPop(float v) {

  return smoothstep(0.5, 0.62, v) * (1.0 - smoothstep(0.62, 0.82, v));
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main() {

  float push = uStyleMix * (1.0 - uStyleMix) * 4.0;
  float pz = 1.0 + 0.025 * push;
  vec2 uvA = cover((vUv - 0.5) / (uZoomA * pz) + 0.5);
  vec2 uvB = cover((vUv - 0.5) / (uZoomB * pz) + 0.5);

  vec3 style = mix(texture2D(uStyleA, uvA).rgb, texture2D(uStyleB, uvB).rgb, uStyleMix);

  vec2 realUV = cover((vUv - 0.5) / uRealZoom + 0.5) + uRealShift;
  vec3 realCrisp = texture2D(uReal, realUV).rgb;

  vec2 g = vUv * REVEAL_GRID;
  vec2 base = floor(g);
  float sd = 1e9;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 gc = base + vec2(float(i), float(j));
      float v = cellVal(gc);
      if (cellOn(v) > 0.5) {
        vec2 c = gc + 0.5;

        float hs = 0.62 + 0.14 * cellPop(v);
        float d = sdRoundBox(g - c, vec2(hs), 0.3);
        sd = smin(sd, d, 0.16);
      }
    }
  }

  // uRevealAll overrides the scratch mask so a completed meter shows the whole
  // photograph, not just the cells the cursor happened to touch.
  float m = max(1.0 - smoothstep(-0.06, 0.06, sd), uRevealAll);

  vec3 outc = mix(style, realCrisp, m);

  float e = 0.03;
  float sdx = 1e9, sdy = 1e9;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 gc = base + vec2(float(i), float(j));
      float v = cellVal(gc);
      if (cellOn(v) > 0.5) {
        vec2 c = gc + 0.5;
        float hs = 0.62 + 0.14 * cellPop(v);
        sdx = smin(sdx, sdRoundBox(g + vec2(e, 0.0) - c, vec2(hs), 0.3), 0.16);
        sdy = smin(sdy, sdRoundBox(g + vec2(0.0, e) - c, vec2(hs), 0.3), 0.16);
      }
    }
  }
  vec2 nrm = normalize(vec2(sdx - sd, sdy - sd) + 1e-6);
  float lightBias = dot(nrm, normalize(vec2(-1.0, 1.0)));

  float band = smoothstep(0.0, -0.05, sd) * smoothstep(-0.16, -0.05, sd);
  outc *= 1.0 - band * 0.26 * clamp(-lightBias, 0.0, 1.0);
  outc += band * 0.13 * clamp(lightBias, 0.0, 1.0) * m;

  gl_FragColor = vec4(outc, 1.0);
}
`,X="/portrait/real.jpg",n=[{url:"/portrait/sketch.jpg",bg:[253,246,216],glow:[255,222,80]}],j=n[0].url,A=2.8,k=.28,v=220,x=.13,O=.2,G=5.5,Y=.3,N=.12,_=.45,q=2.4,P=.9,V=1,L=[0,0],Z=class{host;canvas;gl=null;display=null;trail=null;dLoc={};tLoc={};quad=null;styleTex=n.map(()=>null);realTex=null;blackTex=null;styleAR=1;styleIdx=0;styleClock=0;styleMix=0;rtA=null;rtB=null;hasTrail=!1;raf=0;running=!1;visible=!1;painted=!1;destroyed=!1;last=0;time=0;idle=3;w=0;h=0;dpr=1;px=.5;py=.5;tpx=.5;tpy=.5;active=0;autoActive=0;revealSize=x;scratch=0;revealAll=0;revealPhase=0;revealClock=0;lastMove=null;parx=0;pary=0;tiltX=0;tiltY=0;glowX=.5;glowY=.5;glowI=0;onFrame;onReady;pendingCritical=2;ok=!1;constructor(t,i){this.host=t,this.onFrame=i,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",opacity:"0"}),t.appendChild(this.canvas);const e=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,premultipliedAlpha:!1});if(!e)return;this.gl=e,e.clearColor(.06,.06,.07,1);try{this.display=this.build(R,B),this.trail=this.build(R,I)}catch{this.gl=null;return}for(const r of["uStyleA","uStyleB","uStyleMix","uZoomA","uZoomB","uReal","uTrail","uCover","uRealShift","uRealZoom","uParallax","uRevealAll"])this.dLoc[r]=e.getUniformLocation(this.display,r);for(const r of["uResolution","uMap","uPointer","uActive","uDt","uTime","uSize"])this.tLoc[r]=e.getUniformLocation(this.trail,r);const s=e.getAttribLocation(this.display,"aPosition");this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0),this.setupTrail();const o=this.placeholder([40,40,45,255]);this.styleTex=n.map(()=>o),this.realTex=o,this.blackTex=this.placeholder([0,0,0,255]),this.loadTexture(n[0].url,(r,a)=>{this.styleTex[0]=r,this.styleAR=a,this.markCriticalLoaded(),this.running||this.renderOnce()});for(let r=1;r<n.length;r++){const a=r;this.loadTexture(n[a].url,l=>{this.styleTex[a]=l})}this.loadTexture(X,r=>{this.realTex=r,this.markCriticalLoaded(),this.running||this.renderOnce()}),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerenter",this.onEnter),this.canvas.addEventListener("pointerleave",this.onLeave),this.canvas.addEventListener("pointerdown",this.onPointerDown),this.canvas.addEventListener("pointerup",this.onLeave),this.canvas.addEventListener("pointercancel",this.onLeave),this.resize(),this.ok=!0}markCriticalLoaded(){this.pendingCritical-=1,!(this.pendingCritical>0)&&(this.onReady?.(),this.onReady=void 0)}build(t,i){const e=this.gl,s=(r,a)=>{const l=e.createShader(r);if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(l)||"compile failed");return l},o=e.createProgram();if(e.attachShader(o,s(e.VERTEX_SHADER,t)),e.attachShader(o,s(e.FRAGMENT_SHADER,i)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)||"link failed");return o}placeholder(t){const i=this.gl;if(!i)return null;const e=i.createTexture();return i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(t)),e}setupTrail(){const t=this.gl,i=t.getExtension("OES_texture_half_float");t.getExtension("OES_texture_half_float_linear");const e=i?i.HALF_FLOAT_OES:t.UNSIGNED_BYTE,s=()=>{const a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,v,v,0,t.RGBA,e,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0);const u=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;return t.bindFramebuffer(t.FRAMEBUFFER,null),u?{fb:l,tex:a}:null},o=s(),r=s();if(o&&r){this.rtA=o,this.rtB=r,this.hasTrail=!0;for(const a of[o,r])t.bindFramebuffer(t.FRAMEBUFFER,a.fb),t.viewport(0,0,v,v),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT);t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(.06,.06,.07,1)}}loadTexture(t,i){const e=new Image;e.crossOrigin="anonymous",e.onload=()=>{const s=this.gl;if(!s||this.destroyed)return;const o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),i(o,(e.naturalWidth||1)/(e.naturalHeight||1))},e.src=t}onMove=t=>{const i=this.canvas.getBoundingClientRect();if(this.tpx=(t.clientX-i.left)/i.width,this.tpy=1-(t.clientY-i.top)/i.height,this.lastMove&&this.revealPhase===0){const e=Math.hypot(this.tpx-this.lastMove[0],this.tpy-this.lastMove[1]);this.scratch=Math.min(1,this.scratch+Math.min(e,N)/G)}this.lastMove=[this.tpx,this.tpy],this.active=1,this.wake()};onEnter=()=>{this.lastMove=null,this.active=1,this.wake()};onPointerDown=t=>{this.lastMove=null,this.active=1,this.wake(),this.onMove(t)};onLeave=()=>{this.lastMove=null,this.active=0};wake(){this.visible&&!this.running&&this.startLoop()}resize(){const t=this.host.getBoundingClientRect();this.dpr=Math.min(2,window.devicePixelRatio||1),this.w=t.width,this.h=t.height;const i=Math.max(1,Math.round(this.w*this.dpr)),e=Math.max(1,Math.round(this.h*this.dpr));(this.canvas.width!==i||this.canvas.height!==e)&&(this.canvas.width=i,this.canvas.height=e,this.gl?.viewport(0,0,i,e),this.running||this.renderOnce())}coverScale(t){const i=this.w/Math.max(1,this.h);return i>t?[1,t/i]:[i/t,1]}setVisible(t){this.ok&&(this.visible=t,t?(this.resize(),this.startLoop()):this.pause())}startLoop(){if(!this.ok||this.running)return;this.running=!0,this.resize(),this.last=0;const t=i=>{this.running&&(this.frame(i),this.raf=requestAnimationFrame(t))};this.raf=requestAnimationFrame(t)}pause(){this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0}renderStill(){this.resize(),this.renderDisplay()}renderOnce(){this.running||requestAnimationFrame(()=>this.renderDisplay())}frame(t){const i=this.last?Math.min(.05,(t-this.last)/1e3):.016;if(this.last=t,this.time+=i,this.idle=this.active?0:this.idle+i,n.length>1&&(this.styleClock+=i),this.styleClock<A)this.styleMix=0;else if(this.styleClock<3.08){const h=(this.styleClock-A)/k;this.styleMix=h*h*h*(h*(h*6-15)+10)}else this.styleIdx=(this.styleIdx+1)%n.length,this.styleClock=0,this.styleMix=0;this.stepScratch(i);const e=Math.min(1,Math.max(0,this.idle-.4)/.9),s=this.time,o=.5,r=.66,a=o+.16*Math.sin(s*1.15)+.09*Math.sin(s*2.6+1)+.05*Math.cos(s*4.1+.4),l=r+.13*Math.cos(s*.95+2.1)+.07*Math.sin(s*2.2+.5)+.04*Math.cos(s*3.7+1.7),u=this.active?this.tpx:this.tpx*(1-e)+a*e,M=this.active?this.tpy:this.tpy*(1-e)+l*e,f=Math.max(this.active,e);this.revealSize=x+(O-x)*(e*(1-this.active)),this.px+=(u-this.px)*.4,this.py+=(M-this.py)*.4,this.autoActive=f;const m=.02+.05*(e*(1-this.active)),b=-(this.px-.5)*2*m*Math.max(f,this.active),S=(this.py-.5)*2*m*Math.max(f,this.active);this.parx+=(b-this.parx)*.045,this.pary+=(S-this.pary)*.045;const y=7+5*(e*(1-this.active)),w=(this.px-.5)*2*y,z=(this.py-.5)*2*y;this.tiltY+=(w-this.tiltY)*.06,this.tiltX+=(z-this.tiltX)*.06;const F=this.px,D=1-this.py;this.glowX+=(F-this.glowX)*.08,this.glowY+=(D-this.glowY)*.08;const U=.28+.72*f+.4*this.active;this.glowI+=(U-this.glowI)*.09;const p=n[this.styleIdx],E=n[(this.styleIdx+1)%n.length],T=(h,g)=>{const d=this.styleMix;return`rgb(${Math.round(h[0]+(g[0]-h[0])*d)}, ${Math.round(h[1]+(g[1]-h[1])*d)}, ${Math.round(h[2]+(g[2]-h[2])*d)})`};this.onFrame?.({tiltX:this.tiltX,tiltY:this.tiltY,glowX:this.glowX,glowY:this.glowY,glowI:this.glowI,bg:T(p.bg,E.bg),glowColor:T(p.glow,E.glow),scratch:this.scratch,revealAll:this.revealAll}),this.hasTrail&&this.stepTrail(i),this.renderDisplay()}stepScratch(t){const i=e=>{const s=Math.min(1,Math.max(0,e));return s*s*(3-2*s)};if(this.revealPhase===0){this.scratch>=1?(this.revealPhase=1,this.revealClock=0):this.active||(this.scratch=Math.max(0,this.scratch-t*Y));return}if(this.revealClock+=t,this.revealPhase===1){this.revealAll=i(this.revealClock/_),this.revealClock>=_&&(this.revealPhase=2,this.revealClock=0,this.revealAll=1);return}if(this.revealPhase===2){this.revealAll=1,this.revealClock>=q&&(this.revealPhase=3,this.revealClock=0);return}this.revealAll=1-i(this.revealClock/P),this.revealClock>=P&&(this.revealPhase=0,this.revealClock=0,this.revealAll=0,this.scratch=0,this.lastMove=null)}stepTrail(t){const i=this.gl;if(!this.rtA||!this.rtB)return;i.useProgram(this.trail),i.bindFramebuffer(i.FRAMEBUFFER,this.rtB.fb),i.viewport(0,0,v,v),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.rtA.tex),i.uniform1i(this.tLoc.uMap,0),i.uniform2f(this.tLoc.uResolution,v,v),i.uniform2f(this.tLoc.uPointer,this.px,this.py),i.uniform1f(this.tLoc.uActive,this.autoActive),i.uniform1f(this.tLoc.uDt,t),i.uniform1f(this.tLoc.uTime,this.time),i.uniform1f(this.tLoc.uSize,this.revealSize),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null);const e=this.rtA;this.rtA=this.rtB,this.rtB=e}renderDisplay(){const t=this.gl;if(!t||!this.display)return;t.viewport(0,0,this.canvas.width,this.canvas.height),t.useProgram(this.display);const i=this.styleTex[this.styleIdx]??this.blackTex,e=this.styleTex[(this.styleIdx+1)%n.length]??i;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,i),t.uniform1i(this.dLoc.uStyleA,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e),t.uniform1i(this.dLoc.uStyleB,1),t.uniform1f(this.dLoc.uStyleMix,this.styleMix),t.uniform1f(this.dLoc.uZoomA,n[this.styleIdx].zoom??1),t.uniform1f(this.dLoc.uZoomB,n[(this.styleIdx+1)%n.length].zoom??1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.realTex),t.uniform1i(this.dLoc.uReal,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.hasTrail&&this.rtA?this.rtA.tex:this.blackTex),t.uniform1i(this.dLoc.uTrail,3);const[s,o]=this.coverScale(this.styleAR);t.uniform2f(this.dLoc.uCover,s,o),t.uniform2f(this.dLoc.uRealShift,L[0],L[1]),t.uniform1f(this.dLoc.uRealZoom,V),t.uniform2f(this.dLoc.uParallax,this.parx,this.pary),t.uniform1f(this.dLoc.uRevealAll,this.revealAll),t.drawArrays(t.TRIANGLES,0,3),this.painted||(this.painted=!0,this.canvas.style.opacity="1")}destroy(){this.destroyed=!0,this.visible=!1,this.pause(),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerenter",this.onEnter),this.canvas.removeEventListener("pointerleave",this.onLeave),this.canvas.removeEventListener("pointerdown",this.onPointerDown),this.canvas.removeEventListener("pointerup",this.onLeave),this.canvas.removeEventListener("pointercancel",this.onLeave);const t=this.gl;if(t){const i=new Set;[...this.styleTex,this.realTex,this.blackTex,this.rtA?.tex??null,this.rtB?.tex??null].forEach(e=>e&&i.add(e)),i.forEach(e=>t.deleteTexture(e)),[this.rtA?.fb,this.rtB?.fb].forEach(e=>e&&t.deleteFramebuffer(e)),this.quad&&t.deleteBuffer(this.quad),t.getExtension("WEBGL_lose_context")?.loseContext()}this.canvas.remove()}},c=document.querySelector("[data-portrait-tile]");if(c){const t=document.documentElement,i=window.matchMedia("(prefers-reduced-motion: reduce)"),e=c.querySelector("[data-portrait-meter]"),s=c.querySelector("[data-portrait-meter-fill]"),o=s?.getTotalLength()??0;s&&o&&(s.style.strokeDasharray=`${o}`,s.style.strokeDashoffset=`${o}`);const r=new Z(c,a=>{if(t.style.setProperty("--style-bg",a.bg),t.style.setProperty("--style-glow",a.glowColor),c.style.setProperty("--tilt-x",`${a.tiltX.toFixed(3)}deg`),c.style.setProperty("--tilt-y",`${a.tiltY.toFixed(3)}deg`),c.style.setProperty("--glow-x",a.glowX.toFixed(4)),c.style.setProperty("--glow-y",a.glowY.toFixed(4)),c.style.setProperty("--glow-i",a.glowI.toFixed(4)),e&&s&&o){const l=Math.max(Math.min(1,a.scratch*6),a.revealAll);e.style.opacity=l.toFixed(3);const u=Math.max(a.scratch,a.revealAll);s.style.strokeDashoffset=`${o*(1-u)}`}});r.ok?i.matches?r.onReady=()=>r.renderStill():(new IntersectionObserver(a=>{for(const l of a)r.setVisible(l.isIntersecting)},{rootMargin:"120px"}).observe(c),new ResizeObserver(()=>r.resize()).observe(c)):r.destroy()}
