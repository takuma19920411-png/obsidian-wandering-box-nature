// Macの「写真の主役を見つける」機能（Vision）を使う。main.js から呼ぶ
// 使い方: osascript -l JavaScript vision.js 画像ファイル 注目度の地図の書き出し先(png)
// 返すもの：目立つ物の枠（JSON）。あわせて「人が見る所の濃さ」の地図を png で書き出す
ObjC.import('Foundation');
ObjC.import('Vision');
ObjC.import('CoreImage');
ObjC.import('AppKit');
function run(argv) {
  const out = [];
  const url = $.NSURL.fileURLWithPath(argv[0]);
  const handler = $.VNImageRequestHandler.alloc.initWithURLOptions(url, $.NSDictionary.dictionary);
  const reqs = [$.VNGenerateObjectnessBasedSaliencyImageRequest.alloc.init, $.VNGenerateAttentionBasedSaliencyImageRequest.alloc.init];
  for (let r = 0; r < reqs.length; r++) {
    const req = reqs[r];
    const ok = handler.performRequestsError($.NSArray.arrayWithObject(req), null);
    if (!ok) continue;
    const res = req.results;
    if (!res || res.count < 1) continue;
    const ob = res.objectAtIndex(0);
    const objs = ob.salientObjects;
    if (objs) for (let i = 0; i < objs.count; i++) {
      const o = objs.objectAtIndex(i), b = o.boundingBox;
      out.push({ kind: r === 0 ? 'object' : 'attention', x: b.origin.x, y: b.origin.y, w: b.size.width, h: b.size.height, c: o.confidence });
    }
    if (r === 1 && argv[1]) {
      try {
        const ci = $.CIImage.imageWithCVPixelBuffer(ob.pixelBuffer);
        const rep = $.NSBitmapImageRep.alloc.initWithCIImage(ci);
        const png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary);
        png.writeToFileAtomically(argv[1], true);
        out.push({ kind: 'heatmap', w: rep.pixelsWide, h: rep.pixelsHigh });
      } catch (e) { out.push({ kind: 'heatmap-error', msg: String(e) }); }
    }
  }
  return JSON.stringify(out);
}
