// Wandelt einen Text in Pfade um (CoreText). Aufruf: swift glyphen.swift <Schriftdatei> <Gewicht> <Text>
// Ausgabe: JSON mit je Glyphe: Zeichen, x-Lage, Vorschub, Pfad (y nach unten, Einheit 1000 je Geviert)
import Foundation
import CoreText
import CoreGraphics

let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1])
let gewicht = Double(args[2])!
let text = args[3]
guard let descs = CTFontManagerCreateFontDescriptorsFromURL(url as CFURL) as? [CTFontDescriptor], let d0 = descs.first else { print("{\"fehler\":\"Schrift nicht lesbar\"}"); exit(1) }
let wghtTag = NSNumber(value: 0x77676874) // 'wght'
let d = CTFontDescriptorCreateCopyWithAttributes(d0, [kCTFontVariationAttribute: [wghtTag: NSNumber(value: gewicht)]] as CFDictionary)
let font = CTFontCreateWithFontDescriptor(d, 1000, nil)
let attr = NSAttributedString(string: text, attributes: [NSAttributedString.Key(kCTFontAttributeName as String): font, NSAttributedString.Key(kCTLigatureAttributeName as String): 0])
let line = CTLineCreateWithAttributedString(attr)
let runs = CTLineGetGlyphRuns(line) as! [CTRun]
func r(_ v: CGFloat) -> String { let s = String(format: "%.2f", Double(v)); return s.hasSuffix(".00") ? String(s.dropLast(3)) : s }
var out: [String] = []
let chars = Array(text.utf16)
for run in runs {
  let n = CTRunGetGlyphCount(run)
  var glyphs = [CGGlyph](repeating: 0, count: n), pos = [CGPoint](repeating: .zero, count: n), adv = [CGSize](repeating: .zero, count: n), idx = [CFIndex](repeating: 0, count: n)
  CTRunGetGlyphs(run, CFRange(location: 0, length: n), &glyphs)
  CTRunGetPositions(run, CFRange(location: 0, length: n), &pos)
  CTRunGetAdvances(run, CFRange(location: 0, length: n), &adv)
  CTRunGetStringIndices(run, CFRange(location: 0, length: n), &idx)
  let rf = (CTRunGetAttributes(run) as NSDictionary)[kCTFontAttributeName as String] as! CTFont
  for i in 0..<n {
    var p = ""
    if let path = CTFontCreatePathForGlyph(rf, glyphs[i], nil) {
      path.applyWithBlock { e in
        let pts = e.pointee.points
        switch e.pointee.type {
        case .moveToPoint: p += "M\(r(pts[0].x)) \(r(-pts[0].y))"
        case .addLineToPoint: p += "L\(r(pts[0].x)) \(r(-pts[0].y))"
        case .addQuadCurveToPoint: p += "Q\(r(pts[0].x)) \(r(-pts[0].y)) \(r(pts[1].x)) \(r(-pts[1].y))"
        case .addCurveToPoint: p += "C\(r(pts[0].x)) \(r(-pts[0].y)) \(r(pts[1].x)) \(r(-pts[1].y)) \(r(pts[2].x)) \(r(-pts[2].y))"
        case .closeSubpath: p += "Z"
        @unknown default: break
        }
      }
    }
    let ch = String(utf16CodeUnits: [chars[idx[i]]], count: 1)
    out.append("{\"z\":\"\(ch)\",\"x\":\(r(pos[i].x)),\"v\":\(r(adv[i].width)),\"d\":\"\(p)\"}")
  }
}
let name = CTFontCopyPostScriptName(font) as String
print("{\"schrift\":\"\(name)\",\"gewicht\":\(gewicht),\"xhoehe\":\(r(CTFontGetXHeight(font))),\"oberlaenge\":\(r(CTFontGetAscent(font))),\"unterlaenge\":\(r(CTFontGetDescent(font))),\"versal\":\(r(CTFontGetCapHeight(font))),\"breite\":\(r(CGFloat(CTLineGetTypographicBounds(line, nil, nil, nil)))),\"glyphen\":[\(out.joined(separator: ","))]}")
