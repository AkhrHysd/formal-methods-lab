# 第008回の演習

[セットアップ](../../README.md)を済ませ、述語・命題・証明項の区別と、Vitest のアサーション、Lean の `#check` と InfoView の基本操作を確認しておく。実践は合計16分。

## 演習A（3分） 全称命題と反例

各文を「すべての x について」の形で読み、定義域、述語、真偽を記録する。偽なら反例を一つ挙げ、真なら理由を書く。

| 文 | 定義域 | 述語 | 真偽 | 反例または理由 |
| --- | --- | --- | --- | --- |
| 1 から 4 までの整数はすべて正である | | | | |
| 0 から 4 までの整数はすべて正である | | | | |

## 演習B（5分） TypeScript の実装と6テスト

1. [実装ファイル](../../typescript/exercises/008-universal-quantifier/universal.ts)の `allSatisfy` を完成させる。入力は非負の安全な整数からなる密な有限配列とし、述語は純粋で停止すると仮定する。
2. `for...of` で走査し、述語を満たさない要素を見つけた時点で終了する。全要素が満たすときは `true` を返す。空配列も `true` とする。
3. [テストファイル](../../typescript/exercises/008-universal-quantifier/universal.test.ts)の6ケースに期待値を記入し、テスト本体の例外をアサーションに置き換える。

- 空配列での述語の呼び出し回数と判定結果：
- `[3, 2]` で最後に述語を適用する要素とその理由：

## 演習C（3分） 命題と証明項の型の観察

[Lean ファイル](../../lean/Exercises/L008UniversalQuantifier.lean)の `section` 内の `#check` を InfoView で確認する。式の型と、その式が述語・命題・証明項のどれかを記録する。

| 式 | 表示された型 | 分類 |
| --- | --- | --- |
| `P` | | |
| `∀ n : Nat, P n` | | |
| `hAll` | | |
| `hAll 5` | | |

## 演習D（5分） Lean の3定理の証明

同じ Lean ファイルで `allKeepLeft`、`atThree`、`allTransfer` の証明を完成させる。使う道具は `intro`、`exact`、`And.left`、関数適用。Mathlib は導入しない。

| 定理 | 選んだ道具と、その時点のゴールまたは証明項の型 |
| --- | --- |
| `allKeepLeft` | |
| `atThree` | |
| `allTransfer` | |

## 実行手順と達成条件

Dev Container のリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 008-universal-quantifier
```

A・C・D の表と B の回答欄を埋める。B の6ケースに期待値とアサーションを記入し、最初の不成立で終了する実装を完成させる。D の3定理を `sorry` と独自公理なしで証明し、個別検証の成功を確認する。配布時点の個別検証は未完成箇所で失敗する。
