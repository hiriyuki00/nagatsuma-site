// イラスト素材の取得と色合わせ：npm run illust
// Loose Drawing（https://loosedrawing.com/ 商用可・クレジット不要・加工可）の絵をダウンロードし、
// 線を紺、黄色の面をピンク、灰色の面を薄い青灰に塗り替えて public/illust/ に保存する。
// 使う絵を変えるときは下の list の id を変える（id は各イラストページのURLの数字）。
import fs from 'node:fs';
import sharp from 'sharp';

const list = [
  { file: 'statement', id: 1778, title: '団体ツアー' },
  { file: 'about', id: 701, title: '目的地までの地図とナビ' },
  { file: 'service-1', id: 1779, title: '車窓と旅行客' },
  { file: 'service-2', id: 963, title: '結婚式' },
  { file: 'service-3', id: 1756, title: '修学旅行' },
  { file: 'service-4', id: 1187, title: '男性運転手' },
];

// 元の3色 → サイトの色
const src = { line: [34, 20, 20], fill: [232, 212, 120], gray: [214, 214, 214] };
const dst = { line: [0x1f, 0x35, 0x50], fill: [0xf3, 0xb3, 0xc8], gray: [0xdd, 0xe5, 0xee] };

const outDir = new URL('../public/illust/', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });

for (const it of list) {
  const url = `https://loosedrawing.com/assets/media/illustrations/png/${it.id}.png`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  const { data, info } = await sharp(Buffer.from(await res.arrayBuffer())).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += 4) {
    if (!data[p + 3]) continue;
    // 近い元の色ほど強く効かせて混ぜる（線と面の境目のにじみもなめらかに塗り替わる）
    const w = {};
    let t = 0;
    for (const k of Object.keys(src)) {
      const s = src[k];
      const d = Math.hypot(data[p] - s[0], data[p + 1] - s[1], data[p + 2] - s[2]) + 1;
      w[k] = 1 / (d * d);
      t += w[k];
    }
    for (let j = 0; j < 3; j++) data[p + j] = Math.round((dst.line[j] * w.line + dst.fill[j] * w.fill + dst.gray[j] * w.gray) / t);
  }
  const out = new URL(`${it.file}.png`, outDir);
  await sharp(data, { raw: info }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(out.pathname);
  console.log(`✓ ${it.file}.png ← ${it.title}（${it.id}）`);
}

// 出どころの記録
fs.writeFileSync(new URL('../docs/illust-sources.md', import.meta.url),
  `# イラストの出どころ\n\nすべて Loose Drawing（https://loosedrawing.com/ ）。商用利用可・クレジット不要・加工可。イラストそのものの再配布・販売は禁止。\nサイトの色に合わせて色を塗り替えている（tools/fetch-illust.mjs）。\n\n| ファイル | 元の絵 | URL |\n|---|---|---|\n` +
  list.map((it) => `| public/illust/${it.file}.png | ${it.title} | https://loosedrawing.com/illust/${it.id}/ |`).join('\n') + '\n');
