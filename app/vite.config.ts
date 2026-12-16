import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import contentBoxPlugin from './src/plugins/contentBoxPlugin'

let spaShellWritten = false

function writeSpaShell(indexHTML: string) {
  if (spaShellWritten) return
  spaShellWritten = true
  const outFile = path.resolve('dist', 'spa-shell.html')
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, indexHTML)
}

// ssgOptions は vite-react-ssg が読む。Vite の UserConfig 型には無いので、実行時のオブジェクトに残す。
const config = {
  plugins: [react(), contentBoxPlugin()],
  build: {
    // gzip サイズ計測をスキップし、本番ビルド時のピークメモリを抑える
    reportCompressedSize: false,
  },
  optimizeDeps: {
    include: ['react-katex'],
  },
  ssr: {
    // SSG 時: react-helmet-async はバンドル必須
    // react-katex は CJS のみのため、外部化せずバンドルして ESM の名前付き import を解決する
    noExternal: ['react-helmet-async', 'react-katex'],
  },
  ssgOptions: {
    // 同時にプリレンダーするページ数。既定の 20 だと Netlify のビルドでメモリが尽きる。
    concurrency: 8,
    // プリレンダーしない経路（フロー、定義一覧、クイズ、404）用。
    // ホームページの HTML を返すと、その canonical がトップのまま残る。
    onBeforePageRender(route: string, indexHTML: string) {
      void route
      writeSpaShell(indexHTML)
      return indexHTML
    },
  },
}

export default defineConfig(({ command }) => ({
  ...config,
  // 本番の出力はソースマップを含まない。それでも esbuild は変換のたびにマップを作り、
  // ビルド中ずっと保持されるので、ビルド時は作らせない（開発サーバーでは作る）。
  esbuild: command === 'build' ? { sourcemap: false } : {},
}) as UserConfig)
