# 第008回の演習

[セットアップ](../../README.md)を済ませ、述語・命題・証明項の区別と、Vitest のアサーション、Lean の `#check` と InfoView の基本操作を確認しておく。実践は合計16分。

## 演習A（3分） 全称命題と反例

各文を「すべての x について」の形で読み、定義域、述語、真偽を記録する。偽なら反例を一つ挙げ、真なら理由を書く。

| 文 | 定義域 | 述語 | 真偽 | 反例または理由 |
| --- | --- | --- | --- | --- |
| 1 から 4 までの整数はすべて正である | 1 =< x =< 4 | P (x) := x > 0 | true | 正しい |
| 0 から 4 までの整数はすべて正である | 0 =< x =< 4 | P (x) := x > 0 | false | 0 は正の整数ではない |


∀ n : Nat, n ≥ 0
集合Nに属するすべての nについて 0 以上であることが成立する
集合Nが0を含む全ての自然数であればこの証明は成立する

∀ n : Nat, n > 0
集合Nに属するすべての n について 0 よりおおきいことが成立する
集合Nが0を含む全ての自然数であればこの証明は成立しない
n = 0 のとき 0 > 0 なので 偽


∀ n : Nat, n = n
集合Nに属するすべての n について、 n = n が成立する
集合Nが0を含む全ての自然数であれば 0 = 0 , 1 = 1 n は必ず同じなので成立する

∀ n : Nat, n < 100
集合Nに属するすべての n について、 n は 100 より小さいことが成立する
集合Nが0を含む全ての自然数であればn = 101 101 < 100 となり成立しない

## 演習B（5分） TypeScript の実装と6テスト

1. [実装ファイル](../../typescript/exercises/008-universal-quantifier/universal.ts)の `allSatisfy` を完成させる。入力は非負の安全な整数からなる密な有限配列とし、述語は純粋で停止すると仮定する。
2. `for...of` で走査し、述語を満たさない要素を見つけた時点で終了する。全要素が満たすときは `true` を返す。空配列も `true` とする。
3. [テストファイル](../../typescript/exercises/008-universal-quantifier/universal.test.ts)の6ケースに期待値を記入し、テスト本体の例外をアサーションに置き換える。

- 空配列での述語の呼び出し回数と判定結果： 0 true
- `[3, 2]` で最後に述語を適用する要素とその理由：　3  false が一度出た時点で以降の証明は不要になるので

[2, 4, 6] / 偶数 : true
[2, 3, 4] / 偶数 : false
[3, 2] / 偶数 : false
[] / 偶数 : true
[0] / 偶数 : true
[0, 1, …, 10] / 10未満 : false

## 演習C（3分） 命題と証明項の型の観察

P :  Nat → Prop
P 7 : Prop
∀ n : Nat, P n : Prop
h : ∀ n : Nat, P n
h 7 : P 7

[Lean ファイル](../../lean/Exercises/L008UniversalQuantifier.lean)の `section` 内の `#check` を InfoView で確認する。式の型と、その式が述語・命題・証明項のどれかを記録する。

| 式 | 表示された型 | 分類 |
| --- | --- | --- |
| `P` | Nat → Prop | 述語 |
| `∀ n : Nat, P n` | Prop | 命題 |
| `hAll` | ∀ (n : Nat), P n | 証明項 |
| `hAll 5` |　P 5 | 証明項 |

## 演習D（5分） Lean の3定理の証明

同じ Lean ファイルで `allKeepLeft`、`atThree`、`allTransfer` の証明を完成させる。使う道具は `intro`、`exact`、`And.left`、関数適用。Mathlib は導入しない。

| 定理 | 選んだ道具と、その時点のゴールまたは証明項の型 |
| --- | --- |
| `allKeepLeft` | intro h:  P n| 
| `atThree` | exact h 3: Nat|
| `allTransfer` | have f : P n → Q n := hPQ n:  Q n|

## 実行手順と達成条件

Dev Container のリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 008-universal-quantifier
```

A・C・D の表と B の回答欄を埋める。B の6ケースに期待値とアサーションを記入し、最初の不成立で終了する実装を完成させる。D の3定理を `sorry` と独自公理なしで証明し、個別検証の成功を確認する。配布時点の個別検証は未完成箇所で失敗する。
