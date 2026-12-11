# sandbox/nodenext

`moduleResolution: "nodenext"` の利用側から、各パッケージの型定義が正しく解決できることを確認するためのプロジェクトです。

各パッケージは `"type": "module"` を宣言しているため、`nodenext` / `node16` では型定義が ESM として扱われ、相対パスに拡張子の明記が必要になります。満たさない指定が型定義に残っていると、エラーにはならずに export が `any` になったり、存在しない扱いになったりします。

`src/index.tsx` は、誤った使い方に `@ts-expect-error` を付けています。型が `any` になっていると「エラーが発生しない」ため、`@ts-expect-error` が未使用のエラーになり、型チェックが失敗します。

## 実行方法

各パッケージのビルド成果物を参照するため、先にビルドが必要です。

```sh
pnpm ui build
pnpm charts build
pnpm rte build
pnpm -F nodenext typecheck
```
