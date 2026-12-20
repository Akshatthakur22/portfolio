// Draws page 1 of public/resume.pdf as a picture for the /resume page.
// Run with: npm run resume:preview (Mac only), after replacing the PDF.
import AppKit
import PDFKit

let document = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
let page = document.page(at: 0)!
let box = page.bounds(for: .mediaBox)
let scale = 1600 / box.width
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1600, pixelsHigh: Int(box.height * scale),
  bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
  colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
let context = NSGraphicsContext(bitmapImageRep: bitmap)!.cgContext
context.setFillColor(.white)
context.fill(CGRect(x: 0, y: 0, width: 1600, height: box.height * scale))
context.scaleBy(x: scale, y: scale)
withExtendedLifetime(document) { page.draw(with: .mediaBox, to: context) }
try! bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[2]))
