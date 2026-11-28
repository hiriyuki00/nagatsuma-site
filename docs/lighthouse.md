# 表示速度（Lighthouse）の記録

目標：スマホ設定で、性能・アクセシビリティ・ベストプラクティス・SEO が各90点以上。
noindex による SEO の減点はそのままでよい（正式公開まで noindex を外さない）。

## 計測の手順
1. `npm run build && npm run preview`
2. 別のターミナルで次を実行する（スマホ設定が既定）。
   ```
   npx lighthouse http://localhost:4321/ --view
   npx lighthouse http://localhost:4321/safety/ --view
   npx lighthouse http://localhost:4321/privacy/ --view
   ```
   Chrome の開発者ツール →「Lighthouse」→「モバイル」でも同じ計測ができる。

## 結果

| 日付 | ページ | 性能 | アクセシビリティ | ベストプラクティス | SEO | 備考 |
|---|---|---|---|---|---|---|
| （未計測） | / | | | | | T4 の作業環境では Lighthouse を実行できなかった |
| （未計測） | /safety/ | | | | | |
| （未計測） | /privacy/ | | | | | |

## 改善した点
- 地図は押すまで読み込まない（T2）。Google への通信と重い iframe を初期表示から外している。
- フォント・イラストは自社配信。CSS はページに埋め込み（`build.inlineStylesheets: 'always'`）。
- イラストは `loading="lazy"`、PNG はパレット圧縮（1枚 16〜26KB）。
