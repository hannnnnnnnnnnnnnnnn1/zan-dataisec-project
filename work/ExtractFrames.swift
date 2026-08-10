import AVFoundation
import AppKit

guard CommandLine.arguments.count >= 3 else {
  fputs("Usage: ExtractFrames <movie> <output-folder>\n", stderr)
  exit(2)
}

let movieURL = URL(fileURLWithPath: CommandLine.arguments[1])
let destination = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
try FileManager.default.createDirectory(at: destination, withIntermediateDirectories: true)
let asset = AVURLAsset(url: movieURL)
let seconds = try await asset.load(.duration).seconds
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.maximumSize = CGSize(width: 1280, height: 0)
generator.requestedTimeToleranceBefore = .zero
generator.requestedTimeToleranceAfter = .zero

let marks: [Double] = Array(stride(from: 0.0, through: seconds, by: 1.0))
for time in marks {
  do {
    let image = try generator.copyCGImage(at: CMTime(seconds: time, preferredTimescale: 600), actualTime: nil)
    let rep = NSBitmapImageRep(cgImage: image)
    if let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.82]) {
      let filename = String(format: "frame-%05.2fs.jpg", time)
      try data.write(to: destination.appendingPathComponent(filename))
    }
  } catch {
    fputs("Frame at \(time)s failed: \(error)\n", stderr)
  }
}
print("duration=\(seconds), frames=\(marks.count)")
