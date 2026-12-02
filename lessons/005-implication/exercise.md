# 第005回の演習

否定（negation）と論理和（disjunction）を復習し、リポジトリのツールをセットアップしておく。実践は合計16分。

## 演習A（3分） 真理値表

古典命題論理の含意（implication）`P → Q` について、4行の出力を記入する。

| P | Q | P → Q（回答欄） |
| --- | --- | --- |
| `false` | `false` | | true
| `false` | `true` | |  true
| `true` | `false` | | false
| `true` | `true` | | true

前件（antecedent）が偽の場合に含意が真になる理由を説明する。

回答欄 前件が偽だと後件がなんであれ含意は空虚な真となる

## 演習B（5分） TypeScript

1. [実装ファイル](../../typescript/exercises/005-implication/implication.ts)の `implies` を演習Aの真理値表に沿って実装する。
2. [テストファイル](../../typescript/exercises/005-implication/implication.test.ts)の4行に期待値を追加する。テスト本体の例外を置き換え、関数の戻り値を期待値と比較するアサーションを書く。
3. 「管理者ならば認証済みである」という不変条件（invariant）について、何を前件・後件に置くかを示し、不変条件に違反する入力を書く。

考察の回答欄 前件はユーザーが管理者である、後件はユーザーは認証済みである、管理者であるのに未認証は仕様違反となる

## 演習C（2分） Leanの関数の型

[Leanファイル](../../lean/Exercises/L005Implication.lean)の先頭に次の2行を一時的に書き、InfoViewでそれぞれの型を確認する。

```lean
#check (fun (P : Prop) (hp : P) => hp)
#check (fun (n : Nat) => n)
```

| コマンド | 表示された型（回答欄） |
| --- | --- |
| 1行目の `#check` | |　fun P hp => hp : ∀ (P : Prop), P → P
| 2行目の `#check` | |　fun n => n : Nat → Nat

両者の共通点と違いを、引数と戻り値の型に注目して説明する。

考察の回答欄 どちらも右辺をそのまま返すが1行目はP と hpを引数に受け取り hpを返す

## 演習D（6分） Leanで含意を証明する

[Leanファイル](../../lean/Exercises/L005Implication.lean)の `identity`、`applyImplication`、`compose` の `sorry` を置き換える。`intro` で仮定を導入し、`exact` でゴールに合う項を渡す。含意の証明を使うときは、関数適用（function application）で引数を渡す。

`identity` と `compose` で、`intro` の直前と直後にカーソルを置き、InfoViewに表示される仮定とゴールの変化を記録する。

| 定理 | `intro` 前の仮定とゴール（回答欄） | `intro` 後の仮定とゴール（回答欄） |
| --- | --- | --- |
| `identity` | | | 
P : Prop
⊢ P → P

P : Prop
h : P
⊢ P

| `compose` | | |
P Q R : Prop
hpq : P → Q
hqr : Q → R
⊢ P → R

P Q R : Prop
hpq : P → Q
hqr : Q → R
h : P
⊢ R



## 実行手順と達成条件

セットアップ済みのリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 005-implication
```

Aの4行と前件が偽の場合の理由を説明できること。Bで全4ケースをアサーションで検査し、不変条件に違反する入力を示すこと。Cの型と考察、Dの仮定とゴールの変化を記録し、3定理を `sorry` や独自公理に頼らず証明すること。配布時点では個別検証は失敗する。演習を解いた後は個別検証の成功を確認する。
