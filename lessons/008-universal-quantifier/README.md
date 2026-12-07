# 第008回 全称量化子（Universal Quantifier）

30分（復習3分、解説7分、実践16分、理解度確認4分）。

## 1. 学習目標（Learning Objectives）

全称命題の定義域を特定し、反例で偽と判断できる。有限配列の全要素の判定を実装し、Lean で全称命題の証明を導入・適用できる。

## 2. 前提知識（Prerequisites）

復習3分で述語 `P : Nat → Prop`、命題 `P 3`、証明項 `h : P 3` の違いと、含意・論理積を振り返る。[第007回](../007-predicate/README.md)

## 3. 概念の解説（Concepts）

「すべての自然数は 5 未満である」の定義域は自然数全体。5 は条件を満たさないので反例（counterexample）になる。定義域を 0 から 4 に限れば同じ述語でも全称命題は真になる。空の定義域では条件を破る要素が存在しないため、全称命題は真になる。これを空虚な真（vacuous truth）という。

## 4. 数学的な定義（Formal Definitions）

`∀ x : A, P x` は「型 `A` のすべての `x` について `P x` が成り立つ」という命題。

- 導入（introduction）では任意の `x : A` を取り、その `x` について `P x` を示す。Lean の `intro` で `x` を文脈に入れられる。
- 除去（elimination）では全称命題の証明 `h` に、定義域の要素 `a : A` を渡す。関数適用 `h a` は `P a` の証明になる。

## 5. TypeScript との対応

`allSatisfy` は渡された有限配列を対象に、各要素で述語が返す `boolean` を調べる。条件を破る最初の要素で判定を終えられる。6件のテストで検査するのは、それぞれの配列と述語の組での動作。Lean のゴールが `∀ n : Nat, P n` なら、証明の対象は仮定のもとでの自然数全体になる。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、A の全称命題と反例（3分）、B の TypeScript 実装と6テスト（5分）、C の型の観察（3分）、D の Lean の3定理の証明（5分）に取り組む。

## 7. 達成条件（Acceptance Criteria）

A で定義域と反例を記録し、C で命題と証明項の型を記録する。TypeScript は `for...of` で走査し、最初の不成立で終了する。6ケースに期待値とアサーションを記述する。Lean の3定理を `sorry` と独自公理なしで証明し、個別検証を通す。

## 8. 理解度テスト（Comprehension Test）

4分。講師がチャットで出題する。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — 4.1 The Universal Quantifier（全称量化子の導入と除去）](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/#the-universal-quantifier)
