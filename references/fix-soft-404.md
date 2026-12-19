# 修正依頼：存在しないURLが「200 + Chapter not found」を返す（ソフト404）

## 背景

- 2026-12-17、Google Search Console から「ページがインデックスに登録されない新しい要因：ソフト 404」という通知が2通届いた（1通は「サイトマップ内のページ」、もう1通はサイト全体）。対象URLはメールに書かれていない。
- ソフト404 とは「サーバーは 200 OK を返しているのに、中身が『見つかりません』のページ」と Google が判断したもの。
- 2026-12-17 に公開サイト（本番デプロイ `6b22972b`、12/16 公開）を確認した結果は次のとおり。

| URL | ステータス | 表示 |
|---|---|---|
| `/roadmap/9-99/1`（存在しない） | **200** | タイトル「Chapter not found \| Math Explorer」、見出し「Chapter not found」と「Return to Topic」リンクだけ |
| `/roadmap/A-2`（旧・大文字） | 301 → `/roadmap/a-2` | 正常 |
| `/roadmap/a-2`、`/roadmap/a-1/1`、`/roadmap/3-16/4`、`/roadmap/1-1/1` | 200 | 正常な中身、canonical は自分自身 |
| `/roadmap/4-21/3/3.3`、`/roadmap/a-1/2/exercises` | 200 | 本文・問題が生HTMLに入っている |

- sitemap.xml の URL はすべて小文字（`/roadmap/a-1/...` など）で、大文字は見当たらなかった。
- **原因（確実なもの）**：存在しないURLに対しても Netlify が SPA のシェル（`spa-shell.html` と思われる）を **200** で返し、画面には「Chapter not found」が出る。これがソフト404 そのもの。Google が以前どこかで見つけた、今は存在しないURLがここに当たると考えられる。
- **サイトマップ内のページについて（未確定）**：今の本番で確かめたサイトマップ内のページはすべて正常だった。通知は 12/16 の公開前に Google がクロールした結果を反映している可能性がある。どのURLかは Search Console の「ソフト 404」の例で確かめる必要がある。

## やってほしいこと

### 1. 現状を確認する

- `netlify.toml` と `public/_redirects`（またはビルドで生成される `dist/_redirects`）を開き、最後にある catch-all のルール（例：`/* /spa-shell.html 200` や `/* /index.html 200`）を確認する。
- 12/16 のデプロイでは「2510 generated pages」「2510 redirect rules」と出ていた。正しいページはすべてプリレンダーされた `.html`（または個別の rewrite）で返せているかを確認する。`/roadmap/<id>/flow`・`/definitions`・`/propositions`、検索ページなど、プリレンダーされていないのに正しいページがあれば一覧にする。

### 2. 存在しないURLには本当の 404 ステータスを返す

- catch-all を **200 ではなく 404** にする。例：

```
# 正しいページの rewrite / 大文字→小文字の 301 はこれより上に置いたまま
/*  /404.html  404
```

- `404.html` は SPA シェルをコピーしたものでよい（中で React が「ページが見つかりません」を表示する）。Netlify はこのとき 404 ステータスでシェルを返すので、見た目は今と同じまま Google には 404 と伝わる。
- **注意**：手順1でプリレンダーされていない正しいページが見つかった場合、それらが 404 にならないよう、そのURLパターンだけ先に `200` の rewrite を書くか、プリレンダー対象に加える。
- 「Chapter not found」「Topic not found」などの表示コンポーネントには、引き続き `<meta name="robots" content="noindex">` を付け、canonical は出さない。

### 3. サイトマップ内のURLがすべて正常か、ビルド後に機械的に確かめる

ビルド後に次を確認するスクリプト（例：`scripts/check-sitemap.mjs`）を作り、`npm run build` の後に実行できるようにする。

- `dist/sitemap.xml` の全 `<loc>` について、対応する `dist/<path>.html`（トップは `dist/index.html`）が存在すること。
- その HTML の `<title>` に `not found` / `見つかりません` が含まれないこと。
- `<link rel="canonical">` がちょうど1つで、`<loc>` と完全に同じURLであること。
- 本文（`<main>` 内のテキスト）が極端に短くないこと（目安：200文字未満を一覧に出す）。章の目次ページのように中身が薄いページが多い場合は、その一覧を報告する。

問題のあったURLは一覧で出力する。0件ならそのままでよい。

### 4. 確認

- ローカルで `netlify dev` などを使い、存在しないURL（例：`/roadmap/9-99/1`）が **404** を返し、画面は今と同じ「not found」表示になることを確認する。
- 正しいページ（`/`、`/roadmap`、`/roadmap/1-1`、`/roadmap/a-1/1`、`/roadmap/1-1/1/1.1`、`/roadmap/1-1/1/exercises`、`/roadmap/4-21/flow` など）が 200 のままであることを確認する。
- 旧大文字URL（`/roadmap/A-1`）が引き続き 301 で小文字に移ることを確認する。

## やらなくてよいこと

- sitemap.xml の形式（小文字・末尾スラッシュなし）は今のままでよい。
- canonical の仕組み（12/11 の修正）は変えない。
