# 第006回 同値（Logical Equivalence / Biconditional）

30分（復習3分、解説7分、実践16分、理解度確認4分）。

## 1. 学習目標（Learning Objectives）

同値を双方向の含意として読み、真理値表と TypeScript のテストで確かめる。Lean では同値の導入と除去に使う道具の型を読み、同値に関する証明を書く。

## 2. 前提知識（Prerequisites）

復習3分で論理積、論理和、含意の向きを振り返る。Vitest のアサーションと Lean の `#check`、InfoView の基本操作を前提とする。[第003回](../003-conjunction/README.md)・[第004回](../004-disjunction/README.md)・[第005回](../005-implication/README.md)

## 3. 概念の解説（Concepts）

`P ↔ Q` は「P であることと Q であることは同値」と読む。たとえば整数が偶数であることと、2 で割った余りが 0 であることは同値になる。片方向の含意を確認したら、前件と後件を入れ替えた方向についても考える。

## 4. 数学的な定義（Formal Definitions）

古典命題論理では、`P ↔ Q` の真理値は `(P → Q) ∧ (Q → P)` の真理値に等しい。Lean の `P ↔ Q` は `Prop` であり、その証明には両方向の含意の証拠が含まれる。

## 5. TypeScript との対応

`equivalent` は二つの入力の真理値から同値の真理値を計算する。二つのアクセス条件が同値かどうかは、同じ入力を与えたときの判定結果を全入力で比較して確認できる。この比較で扱う範囲は、三つの `boolean` の組に限られる。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、A の真理値表（3分）、B の TypeScript 実装とテスト（5分）、C の Lean の型の観察（2分）、D の Lean の証明（6分）に取り組む。

## 7. 達成条件（Acceptance Criteria）

真理値表の4行を埋める。TypeScript で同値の4ケースとアクセス条件の8ケースをアサーションで検査する。Lean で三つの道具の型と役割を記録し、三つの定理を証明する。証明から `sorry` を取り除き、独自公理を使わずに個別検証を通す。

## 8. 理解度テスト（Comprehension Test）

4分。講師がチャットで出題する。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — Propositions and Proofs, 3.3.4 Logical Equivalence](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/#logical-equivalence)
