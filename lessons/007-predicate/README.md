# 第007回 述語（Predicate）

30分（復習3分、解説7分、実践16分、理解度確認4分）。

## 1. 学習目標（Learning Objectives）

命題と述語を区別し、述語の引数の型と個数を説明する。TypeScript で境界値をテストし、Lean で述語を部分適用した式の型を読み、具体的な命題や仮定に基づく命題を証明する。

## 2. 前提知識（Prerequisites）

復習3分で命題（proposition）、否定（negation）、部分適用（partial application）を振り返る。Vitest のアサーションと Lean の `#check`、InfoView の基本操作を前提とする。[第001回](../001-proposition/README.md)・[第002回](../002-negation/README.md)・[第006回](../006-equivalence/README.md)

## 3. 概念の解説（Concepts）

「整数 n は偶数である」は、n を引数に取る述語として扱える。n に 8 を与えると「8 は偶数である」という命題が得られる。二つの引数を順に取るカリー化（currying）した述語では、最初の引数だけを与えると、残りの引数を取る述語が得られる。

## 4. 数学的な定義（Formal Definitions）

一項述語（unary predicate）は、定義域 A の各要素 a に命題 P(a) を対応付ける。二項述語（binary predicate）は、定義域 A と B の各組 (a, b) に命題 R(a, b) を対応付ける。Lean ではそれぞれ `A → Prop` と `A → B → Prop` で表せる。後者は `A → (B → Prop)` と読む。

## 5. TypeScript との対応

TypeScript では述語を `boolean` を返す関数として実装し、渡した入力に対する判定結果をテストする。Lean の述語をすべての引数に適用すると `Prop` の命題が得られ、その命題の証明には命題を型とする項が必要になる。テストで確認できるのは選んだ入力での動作であり、Lean の証明が示す範囲は定理の仮定と結論で決まる。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、A の命題と述語の分類（3分）、B の TypeScript 実装とテスト（5分）、C の Lean の型の観察（3分）、D の Lean の述語の定義と証明（5分）に取り組む。

## 7. 達成条件（Acceptance Criteria）

A の分類と引数の型・個数、C の5式の型を記録する。TypeScript で二つの述語を実装し、境界を含む9ケースをアサーションで検査する。Lean で二つの述語を定義し、四つの定理を証明する。すべての `sorry` を取り除き、独自公理を使わずに個別検証を通す。

## 8. 理解度テスト（Comprehension Test）

4分。講師がチャットで出題する。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — 2.1 Simple Type Theory（関数型と型の確認）](https://lean-lang.org/theorem_proving_in_lean4/Dependent-Type-Theory/#simple-type-theory)
- [Theorem Proving in Lean 4 — 3.1 Propositions as Types（命題と証明項）](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/#propositions-as-types)
