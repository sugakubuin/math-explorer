# Netlify ビルドのメモリ不足（exit code 137）の修正

## 症状
- コミット `1a71fc7`（4-11〜4-14 の追加）以降、Netlify のビルドが `vite-react-ssg build` の途中（dist/roadmap/... を書き出している最中）で `Killed` になり、exit code 137 で失敗する。
- 137 は OS がプロセスを強制終了したという意味で、Node の「JavaScript heap out of memory」とは別。ビルド用マシンそのもののメモリが尽きている。

## 原因の見立て
1. `netlify.toml` の `NODE_OPTIONS = "--max-old-space-size=8192"` が、ビルド用マシンの実メモリと同じくらいかそれ以上の値になっている。Node はヒープを 8GB 近くまで膨らませてよいと判断して GC を遅らせるので、先に OS に殺される。Netlify の案内にある 4096 への変更だけでは、逆に heap out of memory になる可能性がある。
2. `vite-react-ssg` はページを既定で 20 ページ同時に描画する（`ssgOptions.concurrency` の既定値 20）。ページ数が増えたので、同時描画のピークでメモリが足りなくなった。

## 修正
### 1. 同時描画数を下げる（`app/vite.config.ts`）
`ssgOptions` に `concurrency` を追加する。まず 8 で試し、メモリで落ちるなら 4 に下げる。

ページの描画（React の renderToString と JSDOM）は Node の1本のスレッドで順に動くので、同時数を下げても描画そのものの時間はほとんど変わらない見込み。同時数で変わるのは、途中の HTML を何ページぶん同時にメモリに抱えるか。メモリが上限近くまで膨らむと GC に時間を取られるので、下げたほうが速くなることもある。Netlify のビルドは15分で打ち切られるので、成功したらデプロイログで所要時間を確認する。

```ts
  ssgOptions: {
    // 同時にプリレンダーするページ数。既定の 20 だと Netlify のビルドでメモリが尽きる。
    concurrency: 8,
    onBeforePageRender(route: string, indexHTML: string) {
      void route
      writeSpaShell(indexHTML)
      return indexHTML
    },
  },
```

### 2. ヒープ上限をマシンの実メモリより下げる（`netlify.toml`）
```toml
[build.environment]
  NODE_VERSION = "20"
  NODE_OPTIONS = "--max-old-space-size=6144"
```

## 確認
- ローカルで `cd app && npm run build` が通り、`dist/` のページ数が以前と同じかそれ以上であること。
- プッシュ後、Netlify のデプロイが Published になること。
- まだ 137 で落ちる場合は `concurrency` を 4 に下げる。それでも落ちる場合は、`src/data/searchIndex.ts`（約1.4MB）を SSR バンドルから外し、クライアント側で遅延読み込みにすることを検討する。
