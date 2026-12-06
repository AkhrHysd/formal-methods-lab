# 第007回の演習

[セットアップ](../../README.md)を済ませ、Vitest のアサーションと Lean の `#check`、InfoView の基本操作を確認しておく。実践は合計16分。

## 演習A（3分） 命題と述語の分類

各文を命題（proposition）または述語（predicate）に分類し、未指定の引数の型と個数を記録する。数値の定義域は自然数とする。

① 5は偶数である：命題
② xは偶数である：単項述語
③ xはyより大きい：二項述語
④ 10は3より大きい：命題
⑤ xは18以上である：単項述語

| 文 | 分類 | 引数の型 | 引数の個数 |
| --- | --- | --- | --- |
| 年齢17歳の人は成人である | 命題 | nat | 0 |
| 年齢 a 歳の人は成人である | 単項述語 | nat | 1 |
| 残高 b で価格 p の商品を購入できる | 二項述語 | nat | 2 |
| 残高100で価格50の商品を購入できる | 命題 | nat | 0 |

## 演習B（5分） TypeScript の実装とテスト

1. [実装ファイル](../../typescript/exercises/007-predicate/predicate.ts)の `isAdult` と `canAfford` を実装する。年齢が18以上なら成人、残高が価格以上なら購入可能とする。入力はすべて非負の安全な整数と仮定する。
2. [テストファイル](../../typescript/exercises/007-predicate/predicate.test.ts)の9ケースに期待値を記入し、テスト本体の例外をアサーションに置き換える。
3. 成人と購入可否について、判定が切り替わる境界を一つずつ記録する。

- 成人の境界： 18
- 購入可否の境界： 100, 100

## 演習C（3分） Lean の型の観察

[Lean ファイル](../../lean/Exercises/L007Predicate.lean)の `#check` を InfoView で確認し、型と、さらに渡せる引数の個数を記録する。

IsAdult : Nat → Prop
IsAdult 18 : Prop
CanAfford : Nat → Prop → Prop
CanAfford 100 : Nat → Prop
CanAfford 100 50 : Prop

| コマンド | 表示された型 | 残りの引数の個数 |
| --- | --- | --- |
| `#check IsAdult` | Nat → Prop | 1 |
| `#check IsAdult 18` |  Nat | 0 |
| `#check CanAfford` | Nat → Nat → Prop | 2 |
| `#check CanAfford 100` | Nat | 1 |
| `#check CanAfford 100 50` | Nat | 0 |

## 演習D（5分） Lean の述語の定義と証明

[Lean ファイル](../../lean/Exercises/L007Predicate.lean)で、演習Bと同じ条件を自然数（`Nat`）上の `IsAdult` と `CanAfford` として定義する。`adultAt18`、`minorAt17`、`affordExact`、`affordPartial` の証明を書く。道具は `decide` と `exact` を使い、Mathlib は導入しない。

- 各ゴールで選んだ道具とその理由：

## 実行手順と達成条件

セットアップ済みのリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 007-predicate
```

A と C の表を埋め、B の9ケースに期待値とアサーションを記入して境界を記録する。D の二つの定義と四つの証明を完成させ、`sorry` や独自公理がない状態で個別検証が成功することを確認する。配布時点の個別検証は未完成箇所で失敗する。
