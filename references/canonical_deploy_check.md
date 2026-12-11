# canonical 修正の確認

対象: 2026-12-11 の canonical / OGP 修正。本番は `https://mathematics-explorer.netlify.app`。

ローカルでは、プリレンダー後の HTML 1927 件について、canonical と `og:url` が sitemap の `<loc>` と一致し、それぞれ 1 つだけであることを確認済み。ここからは Netlify に載ったあとの応答を見る。

開発サーバーやブラウザで開いた画面は JavaScript が head を書き換える。確認するのは、デプロイ後の生 HTML である。

## 1. デプロイ

- Netlify のビルドが成功していること。失敗すると `scripts/verifyCanonicals.ts` が canonical の不一致で止まっている。
- 本番の URL が、このデプロイを指していること。

## 2. 生 HTML の canonical

次の URL を、JavaScript 実行前の HTML で見る。

- `/`
- `/roadmap`
- `/roadmap/1-1`
- `/roadmap/1-1/1`
- `/roadmap/1-1/1/1.1`（節番号にドットがある）
- `/roadmap/1-1/1/exercises`
- `/about`
- `/privacy`
- `/contact`
- `/mathematician-timeline`

各 URL で次を満たすこと。

- `<link rel="canonical">` がちょうど 1 つで、href がそのページ自身の絶対 URL。
- `<meta property="og:url">` がちょうど 1 つで、canonical と同じ値。
- `<title>` が 1 つで、ページ固有の文言。例: `/about` は「サイトについて | Math Explorer」、`/roadmap/1-1` は「線形代数学I | Math Explorer」。
- トップだけ末尾スラッシュあり（`https://mathematics-explorer.netlify.app/`）。それ以外は末尾スラッシュなし、`.html` なし。

PowerShell の例:

```powershell
curl.exe -s https://mathematics-explorer.netlify.app/about | findstr /i "canonical og:url title"
curl.exe -s https://mathematics-explorer.netlify.app/roadmap/1-1 | findstr /i "canonical og:url title"
curl.exe -s https://mathematics-explorer.netlify.app/roadmap/1-1/1/1.1 | findstr /i "canonical"
```

`/about` を開いたとき、アドレスが `/about/` や `/about.html` に変わらないこと。ステータスは 200 のまま。

## 3. ページ遷移

サイト内リンクで `/roadmap/1-1` から `/about` へ移ったあと、タイトルと canonical が遷移先のものに変わること。ブラウザのコンソールで次が 1 であること。

```js
document.querySelectorAll('link[rel="canonical"]').length
```

## 4. プリレンダーしていないページ

`/roadmap/1-1/flow` の生 HTML に、トップを指す canonical が無いこと。ページ表示後の canonical は `https://mathematics-explorer.netlify.app/roadmap/1-1/flow`。

存在しない URL（例: `/this-page-does-not-exist`）を開いたあと、`noindex` があり、canonical がトップを指していないこと。

前提フロー、定義一覧、命題一覧、クイズは静的 HTML を出していない。生 HTML は canonical のないシェルで、表示後に各ページの `SEO` が canonical を付ける。

## 5. sitemap

`/sitemap.xml` に `/mathematician-timeline` があること。

再生成で件数が 1547 から 1927 に増えている。ロードマップに合わせて増減したためで、外れたのは次の 14 件。意図どおり消えているかだけ見る。

- `/roadmap/2-7/7/7.4`
- `/roadmap/4-2/5/5.4`
- `/roadmap/4-2/5/5.5`
- `/roadmap/4-2/8/8.5`
- `/roadmap/4-5/1/1.5`
- `/roadmap/4-5/1/1.6`
- `/roadmap/4-5/2/2.6`
- `/roadmap/4-5/7/7.5`
- `/roadmap/4-5/7/7.6`
- `/roadmap/4-6/2/2.4`
- `/roadmap/4-6/2/2.5`
- `/roadmap/4-6/3/3.5`
- `/roadmap/4-6/3/3.6`
- `/roadmap/4-6/5/5.5`

## 6. Search Console

上の生 HTML が合ってから行う。

- URL 検査で、`/`、`/about`、`/roadmap/1-1`、節ページのいずれかをライブテストし、Google が読む canonical が各ページ自身であること。
- 「代替ページ（適切な canonical タグあり）」で「修正を検証」を押す。反映には時間がかかる。
