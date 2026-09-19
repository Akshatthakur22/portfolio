var e=`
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
`,t=`
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,n=`
precision highp float;
${e}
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
`,r=`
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
`,i=`/portrait/real.jpg`,a=[{url:`/portrait/sketch.jpg`,bg:[253,246,216],glow:[255,222,80]}];a[0].url;var o=2.8,s=.28,c=220,l=.13,u=.2,d=5.5,f=.3,p=.12,m=.45,h=2.4,g=.9,_=1,v=[0,0],y=class{host;canvas;gl=null;display=null;trail=null;dLoc={};tLoc={};quad=null;styleTex=a.map(()=>null);realTex=null;blackTex=null;styleAR=1;styleIdx=0;styleClock=0;styleMix=0;rtA=null;rtB=null;hasTrail=!1;raf=0;running=!1;visible=!1;painted=!1;destroyed=!1;last=0;time=0;idle=3;w=0;h=0;dpr=1;px=.5;py=.5;tpx=.5;tpy=.5;active=0;autoActive=0;revealSize=l;scratch=0;revealAll=0;revealPhase=0;revealClock=0;lastMove=null;parx=0;pary=0;tiltX=0;tiltY=0;glowX=.5;glowY=.5;glowI=0;onFrame;onReady;pendingCritical=2;ok=!1;constructor(e,o){this.host=e,this.onFrame=o,this.canvas=document.createElement(`canvas`),Object.assign(this.canvas.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,display:`block`,opacity:`0`}),e.appendChild(this.canvas);let s=this.canvas.getContext(`webgl`,{alpha:!1,antialias:!1,premultipliedAlpha:!1});if(!s)return;this.gl=s,s.clearColor(.06,.06,.07,1);try{this.display=this.build(t,r),this.trail=this.build(t,n)}catch{this.gl=null;return}for(let e of[`uStyleA`,`uStyleB`,`uStyleMix`,`uZoomA`,`uZoomB`,`uReal`,`uTrail`,`uCover`,`uRealShift`,`uRealZoom`,`uParallax`,`uRevealAll`])this.dLoc[e]=s.getUniformLocation(this.display,e);for(let e of[`uResolution`,`uMap`,`uPointer`,`uActive`,`uDt`,`uTime`,`uSize`])this.tLoc[e]=s.getUniformLocation(this.trail,e);let c=s.getAttribLocation(this.display,`aPosition`);this.quad=s.createBuffer(),s.bindBuffer(s.ARRAY_BUFFER,this.quad),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(c),s.vertexAttribPointer(c,2,s.FLOAT,!1,0,0),this.setupTrail();let l=this.placeholder([40,40,45,255]);this.styleTex=a.map(()=>l),this.realTex=l,this.blackTex=this.placeholder([0,0,0,255]),this.loadTexture(a[0].url,(e,t)=>{this.styleTex[0]=e,this.styleAR=t,this.markCriticalLoaded(),this.running||this.renderOnce()});for(let e=1;e<a.length;e++){let t=e;this.loadTexture(a[t].url,e=>{this.styleTex[t]=e})}this.loadTexture(i,e=>{this.realTex=e,this.markCriticalLoaded(),this.running||this.renderOnce()}),this.canvas.addEventListener(`pointermove`,this.onMove),this.canvas.addEventListener(`pointerenter`,this.onEnter),this.canvas.addEventListener(`pointerleave`,this.onLeave),this.canvas.addEventListener(`pointerdown`,this.onPointerDown),this.canvas.addEventListener(`pointerup`,this.onLeave),this.canvas.addEventListener(`pointercancel`,this.onLeave),this.resize(),this.ok=!0}markCriticalLoaded(){--this.pendingCritical,!(this.pendingCritical>0)&&(this.onReady?.(),this.onReady=void 0)}build(e,t){let n=this.gl,r=(e,t)=>{let r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)||`compile failed`);return r},i=n.createProgram();if(n.attachShader(i,r(n.VERTEX_SHADER,e)),n.attachShader(i,r(n.FRAGMENT_SHADER,t)),n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))throw Error(n.getProgramInfoLog(i)||`link failed`);return i}placeholder(e){let t=this.gl;if(!t)return null;let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(e)),n}setupTrail(){let e=this.gl,t=e.getExtension(`OES_texture_half_float`);e.getExtension(`OES_texture_half_float_linear`);let n=t?t.HALF_FLOAT_OES:e.UNSIGNED_BYTE,r=()=>{let t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,c,c,0,e.RGBA,n,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),i?{fb:r,tex:t}:null},i=r(),a=r();if(i&&a){this.rtA=i,this.rtB=a,this.hasTrail=!0;for(let t of[i,a])e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.viewport(0,0,c,c),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(.06,.06,.07,1)}}loadTexture(e,t){let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{let e=this.gl;if(!e||this.destroyed)return;let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),t(r,(n.naturalWidth||1)/(n.naturalHeight||1))},n.src=e}onMove=e=>{let t=this.canvas.getBoundingClientRect();if(this.tpx=(e.clientX-t.left)/t.width,this.tpy=1-(e.clientY-t.top)/t.height,this.lastMove&&this.revealPhase===0){let e=Math.hypot(this.tpx-this.lastMove[0],this.tpy-this.lastMove[1]);this.scratch=Math.min(1,this.scratch+Math.min(e,p)/d)}this.lastMove=[this.tpx,this.tpy],this.active=1,this.wake()};onEnter=()=>{this.lastMove=null,this.active=1,this.wake()};onPointerDown=e=>{this.lastMove=null,this.active=1,this.wake(),this.onMove(e)};onLeave=()=>{this.lastMove=null,this.active=0};wake(){this.visible&&!this.running&&this.startLoop()}resize(){let e=this.host.getBoundingClientRect();this.dpr=Math.min(2,window.devicePixelRatio||1),this.w=e.width,this.h=e.height;let t=Math.max(1,Math.round(this.w*this.dpr)),n=Math.max(1,Math.round(this.h*this.dpr));(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=t,this.canvas.height=n,this.gl?.viewport(0,0,t,n),this.running||this.renderOnce())}coverScale(e){let t=this.w/Math.max(1,this.h);return t>e?[1,e/t]:[t/e,1]}setVisible(e){this.ok&&(this.visible=e,e?(this.resize(),this.startLoop()):this.pause())}startLoop(){if(!this.ok||this.running)return;this.running=!0,this.resize(),this.last=0;let e=t=>{this.running&&(this.frame(t),this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}pause(){this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0}renderStill(){this.resize(),this.renderDisplay()}renderOnce(){this.running||requestAnimationFrame(()=>this.renderDisplay())}frame(e){let t=this.last?Math.min(.05,(e-this.last)/1e3):.016;if(this.last=e,this.time+=t,this.idle=this.active?0:this.idle+t,a.length>1&&(this.styleClock+=t),this.styleClock<o)this.styleMix=0;else if(this.styleClock<3.08){let e=(this.styleClock-o)/s;this.styleMix=e*e*e*(e*(e*6-15)+10)}else this.styleIdx=(this.styleIdx+1)%a.length,this.styleClock=0,this.styleMix=0;this.stepScratch(t);let n=Math.min(1,Math.max(0,this.idle-.4)/.9),r=this.time,i=.5+.16*Math.sin(r*1.15)+.09*Math.sin(r*2.6+1)+.05*Math.cos(r*4.1+.4),c=.66+.13*Math.cos(r*.95+2.1)+.07*Math.sin(r*2.2+.5)+.04*Math.cos(r*3.7+1.7),d=this.active?this.tpx:this.tpx*(1-n)+i*n,f=this.active?this.tpy:this.tpy*(1-n)+c*n,p=Math.max(this.active,n);this.revealSize=l+(u-l)*(n*(1-this.active)),this.px+=(d-this.px)*.4,this.py+=(f-this.py)*.4,this.autoActive=p;let m=.02+.05*(n*(1-this.active)),h=-(this.px-.5)*2*m*Math.max(p,this.active),g=(this.py-.5)*2*m*Math.max(p,this.active);this.parx+=(h-this.parx)*.045,this.pary+=(g-this.pary)*.045;let _=7+5*(n*(1-this.active)),v=(this.px-.5)*2*_,y=(this.py-.5)*2*_;this.tiltY+=(v-this.tiltY)*.06,this.tiltX+=(y-this.tiltX)*.06;let b=this.px,x=1-this.py;this.glowX+=(b-this.glowX)*.08,this.glowY+=(x-this.glowY)*.08;let S=.28+.72*p+.4*this.active;this.glowI+=(S-this.glowI)*.09;let C=a[this.styleIdx],w=a[(this.styleIdx+1)%a.length],T=(e,t)=>{let n=this.styleMix;return`rgb(${Math.round(e[0]+(t[0]-e[0])*n)}, ${Math.round(e[1]+(t[1]-e[1])*n)}, ${Math.round(e[2]+(t[2]-e[2])*n)})`};this.onFrame?.({tiltX:this.tiltX,tiltY:this.tiltY,glowX:this.glowX,glowY:this.glowY,glowI:this.glowI,bg:T(C.bg,w.bg),glowColor:T(C.glow,w.glow),scratch:this.scratch,revealAll:this.revealAll}),this.hasTrail&&this.stepTrail(t),this.renderDisplay()}stepScratch(e){let t=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};if(this.revealPhase===0){this.scratch>=1?(this.revealPhase=1,this.revealClock=0):this.active||(this.scratch=Math.max(0,this.scratch-e*f));return}if(this.revealClock+=e,this.revealPhase===1){this.revealAll=t(this.revealClock/m),this.revealClock>=m&&(this.revealPhase=2,this.revealClock=0,this.revealAll=1);return}if(this.revealPhase===2){this.revealAll=1,this.revealClock>=h&&(this.revealPhase=3,this.revealClock=0);return}this.revealAll=1-t(this.revealClock/g),this.revealClock>=g&&(this.revealPhase=0,this.revealClock=0,this.revealAll=0,this.scratch=0,this.lastMove=null)}stepTrail(e){let t=this.gl;if(!this.rtA||!this.rtB)return;t.useProgram(this.trail),t.bindFramebuffer(t.FRAMEBUFFER,this.rtB.fb),t.viewport(0,0,c,c),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.rtA.tex),t.uniform1i(this.tLoc.uMap,0),t.uniform2f(this.tLoc.uResolution,c,c),t.uniform2f(this.tLoc.uPointer,this.px,this.py),t.uniform1f(this.tLoc.uActive,this.autoActive),t.uniform1f(this.tLoc.uDt,e),t.uniform1f(this.tLoc.uTime,this.time),t.uniform1f(this.tLoc.uSize,this.revealSize),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null);let n=this.rtA;this.rtA=this.rtB,this.rtB=n}renderDisplay(){let e=this.gl;if(!e||!this.display)return;e.viewport(0,0,this.canvas.width,this.canvas.height),e.useProgram(this.display);let t=this.styleTex[this.styleIdx]??this.blackTex,n=this.styleTex[(this.styleIdx+1)%a.length]??t;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.uniform1i(this.dLoc.uStyleA,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.uniform1i(this.dLoc.uStyleB,1),e.uniform1f(this.dLoc.uStyleMix,this.styleMix),e.uniform1f(this.dLoc.uZoomA,a[this.styleIdx].zoom??1),e.uniform1f(this.dLoc.uZoomB,a[(this.styleIdx+1)%a.length].zoom??1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.realTex),e.uniform1i(this.dLoc.uReal,2),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.hasTrail&&this.rtA?this.rtA.tex:this.blackTex),e.uniform1i(this.dLoc.uTrail,3);let[r,i]=this.coverScale(this.styleAR);e.uniform2f(this.dLoc.uCover,r,i),e.uniform2f(this.dLoc.uRealShift,v[0],v[1]),e.uniform1f(this.dLoc.uRealZoom,_),e.uniform2f(this.dLoc.uParallax,this.parx,this.pary),e.uniform1f(this.dLoc.uRevealAll,this.revealAll),e.drawArrays(e.TRIANGLES,0,3),this.painted||(this.painted=!0,this.canvas.style.opacity=`1`)}destroy(){this.destroyed=!0,this.visible=!1,this.pause(),this.canvas.removeEventListener(`pointermove`,this.onMove),this.canvas.removeEventListener(`pointerenter`,this.onEnter),this.canvas.removeEventListener(`pointerleave`,this.onLeave),this.canvas.removeEventListener(`pointerdown`,this.onPointerDown),this.canvas.removeEventListener(`pointerup`,this.onLeave),this.canvas.removeEventListener(`pointercancel`,this.onLeave);let e=this.gl;if(e){let t=new Set;[...this.styleTex,this.realTex,this.blackTex,this.rtA?.tex??null,this.rtB?.tex??null].forEach(e=>e&&t.add(e)),t.forEach(t=>e.deleteTexture(t)),[this.rtA?.fb,this.rtB?.fb].forEach(t=>t&&e.deleteFramebuffer(t)),this.quad&&e.deleteBuffer(this.quad),e.getExtension(`WEBGL_lose_context`)?.loseContext()}this.canvas.remove()}},b=document.querySelector(`[data-portrait-tile]`);if(b){let e=document.documentElement,t=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=b.querySelector(`[data-portrait-meter]`),r=b.querySelector(`[data-portrait-meter-fill]`),i=r?.getTotalLength()??0;r&&i&&(r.style.strokeDasharray=`${i}`,r.style.strokeDashoffset=`${i}`);let a=new y(b,t=>{if(e.style.setProperty(`--style-bg`,t.bg),e.style.setProperty(`--style-glow`,t.glowColor),b.style.setProperty(`--tilt-x`,`${t.tiltX.toFixed(3)}deg`),b.style.setProperty(`--tilt-y`,`${t.tiltY.toFixed(3)}deg`),b.style.setProperty(`--glow-x`,t.glowX.toFixed(4)),b.style.setProperty(`--glow-y`,t.glowY.toFixed(4)),b.style.setProperty(`--glow-i`,t.glowI.toFixed(4)),n&&r&&i){let e=Math.max(Math.min(1,t.scratch*6),t.revealAll);n.style.opacity=e.toFixed(3);let a=Math.max(t.scratch,t.revealAll);r.style.strokeDashoffset=`${i*(1-a)}`}});a.ok?t.matches?a.onReady=()=>a.renderStill():(new IntersectionObserver(e=>{for(let t of e)a.setVisible(t.isIntersecting)},{rootMargin:`120px`}).observe(b),new ResizeObserver(()=>a.resize()).observe(b)):a.destroy()}