// 確認用：dist/index.html の外部スクリプトを埋め込み、1ファイルにする
// 後から読み込むチャンク（import("./route.xxx.js")）も data URL にして埋め込む
import fs from 'node:fs';
const dir = process.argv[2];
let html = fs.readFileSync(`${dir}/index.html`, 'utf8');
const chunk = (js) =>
  js.replace(/import\("\.\/([^"]+\.js)"\)/g, (_, f) => {
    const code = chunk(fs.readFileSync(`${dir}/_astro/${f}`, 'utf8'));
    return `import("data:text/javascript;base64,${Buffer.from(code).toString('base64')}")`;
  });
html = html.replace(/<script type="module" src="(\/_astro\/[^"]+)"><\/script>/g, (_, src) => {
  const js = chunk(fs.readFileSync(`${dir}${src}`, 'utf8')).replace(/<\/script/g, '<\\/script');
  return `<script type="module">${js}</script>`;
});
fs.writeFileSync(`${dir}/preview.html`, html);
console.log('scripts left:', (html.match(/src="\/_astro/g) || []).length, 'lazy chunks left:', (html.match(/import\("\.\//g) || []).length, 'size', html.length);
