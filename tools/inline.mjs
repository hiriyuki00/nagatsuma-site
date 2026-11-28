// 確認用：dist/index.html の外部スクリプトを埋め込み、1ファイルにする
import fs from 'node:fs';
const dir = process.argv[2];
let html = fs.readFileSync(`${dir}/index.html`, 'utf8');
html = html.replace(/<script type="module" src="(\/_astro\/[^"]+)"><\/script>/g, (_, src) => {
  const js = fs.readFileSync(`${dir}${src}`, 'utf8').replace(/<\/script/g, '<\\/script');
  return `<script type="module">${js}</script>`;
});
fs.writeFileSync(`${dir}/preview.html`, html);
console.log('scripts left:', (html.match(/src="\/_astro/g) || []).length, 'size', html.length);
