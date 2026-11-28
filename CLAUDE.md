# 株式会社ナガツマ観光バス ホームページ

茨城・千葉の貸切バス会社（旅行業 第2種登録あり）の会社案内サイト。キャッチコピーは「貸切バスから旅行手配まで、まとめておまかせ。」。

## まず読むもの
1. `docs/DESIGN.md`：設計の要点（方針、デザインの軸、停留所、動き、未確定事項）
2. `docs/TASKS.md`：実装タスク（T5 → T1 → T2 → T3 → T4 の順）。依頼されたタスクだけを進め、終わったら報告して止まる
3. `docs/KICKOFF.md`：最初の準備と、最初に渡す指示文

設計の正本は、Claude上のドキュメント「HP設計書 v4（掲載内容Excel準拠）」。このリポジトリの docs はその写し。文言の出典は会社の「HP掲載内容」Excelで、`src/data/site.ts` に入っている。食い違いに気づいたら作業を止めて確認する。

## コマンド
- `npm ci`：依存関係を入れる（package-lock.json のとおり）
- `npm run illust`：イラスト6枚をダウンロードしてサイトの色に塗り替え、public/illust/ に保存
- `npm run dev`：開発サーバー
- `npm run build`：本番ビルド（dist/）
- `npm run preview`：ビルド結果を http://localhost:4321 で表示
- `PREVIEW=1 npx astro build --outDir dist-preview && node tools/inline.mjs dist-preview`：確認用の1ファイル（dist-preview/preview.html）。フォントだけGoogle Fontsから読む
- `python3 tools/shoot.py 1280 800 pc 0,800,1600`：スクロールしながらスクリーンショット（Playwrightが必要）

## 構成
- `src/data/site.ts`：文言・会社情報・数値のすべて。ここ以外に文言を書かない。未確定は null（画面では「確認中」）
- `src/pages/index.astro`：トップ（1ページ完結。Excelのシート順に、Excelにない「私たちを知る」「利用シーン」「安全を知る」を加えた停留所を並べる）
- `src/components/StopSection.astro`：停留所の外枠（英語ラベル＋見出し、線が通る側の余白）
- `src/components/Header.astro` / `Hero.astro`
- `src/components/Illust.astro`：イラストの枠（ファイルが無ければ点線の枠を出す）。絵は控えめに揺れ、「動きを止める」ボタンで止まる
- `src/scripts/route.ts`：道の線、停留所の点、見出しの表示、パララックス、カウントアップ（GSAP＋ScrollTrigger、表示判定は IntersectionObserver）
- `src/styles/global.css`：デザイントークン（Tailwind CSS 4 の @theme）と共通クラス
- `src/styles/fonts-local.css`：フォント（@fontsource、自社配信）。`@font-face` が数百個あるため、ページには埋め込まず `src/layouts/Base.astro` が別ファイルとして描画を止めずに読み込む（`?url` で読み込み、`media="print"` → 読み込み後 `all`）。`PREVIEW=1` のときは代わりに Google Fonts を読む

## 守ること
- Excelにない宣伝文を足さない。新しい色を足さない。動きは prefers-reduced-motion で止める
- 外部への通信を増やさない（アクセス解析なし、フォントは自社配信、イラストも自社配信）
- 正式公開までは noindex を外さない
