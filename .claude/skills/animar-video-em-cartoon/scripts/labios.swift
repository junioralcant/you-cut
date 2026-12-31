// Mede os lábios de cada rosto com o Vision do macOS. Uso: labios <pasta com 0001.jpg...> <quadros>  -> quadro x y altura abertura (0 a 1; abertura em % da altura do rosto)
import Vision
import Foundation
import ImageIO
let dir = CommandLine.arguments[1], n = Int(CommandLine.arguments[2])!
var out = [String](repeating: "", count: n); let trava = NSLock()
DispatchQueue.concurrentPerform(iterations: n) { i in autoreleasepool {
  let u = URL(fileURLWithPath: String(format: "%@/%04d.jpg", dir, i + 1))
  guard let s = CGImageSourceCreateWithURL(u as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(s, 0, nil) else { return }
  let r = VNDetectFaceLandmarksRequest(); try? VNImageRequestHandler(cgImage: im, options: [:]).perform([r])
  let W = CGFloat(im.width), H = CGFloat(im.height); var L = ""
  for f in r.results ?? [] {
    guard let l = f.landmarks, let a = l.innerLips, let e = l.leftEye, let g = l.rightEye, a.pointCount > 4 else { continue }
    let p = a.pointsInImage(imageSize: CGSize(width: W, height: H)), m = { (q: [CGPoint]) -> CGPoint in CGPoint(x: q.map(\.x).reduce(0, +) / CGFloat(q.count), y: q.map(\.y).reduce(0, +) / CGFloat(q.count)) }
    let E = m(e.pointsInImage(imageSize: CGSize(width: W, height: H))), G = m(g.pointsInImage(imageSize: CGSize(width: W, height: H))), d = max(1, hypot(G.x - E.x, G.y - E.y))
    let ab = abs(-(G.y - E.y) / d * (p[1].x - p[4].x) + (G.x - E.x) / d * (p[1].y - p[4].y)) / (f.boundingBox.height * H) * 100
    L += String(format: "%d %.4f %.4f %.4f %.2f\n", i, f.boundingBox.midX, 1 - f.boundingBox.midY, f.boundingBox.height, ab)
  }
  trava.lock(); out[i] = L; trava.unlock()
} }
print(out.joined(), terminator: "")
