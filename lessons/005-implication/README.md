# 第005回 含意（Implication）

30分（復習3分、解説7分、実践16分、理解度確認4分）。

## 1. 学習目標（Learning Objectives）

含意の向きを読み取り、真理値表とTypeScriptのテストで表現する。Leanで仮定を導入し、証明を関数として適用する。

## 2. 前提知識（Prerequisites）

復習3分で、第002回の否定と第004回の論理和を振り返る。Vitestの基本操作とLeanの `#check`、InfoViewの使い方を前提とする。[第002回](../002-negation/README.md)・[第004回](../004-disjunction/README.md)

## 3. 概念の解説（Concepts）

「PならばQ」のPを前件（antecedent）、Qを後件（consequent）と呼ぶ。前件と後件を入れ替えた命題が逆（converse）で、含意を読むときは矢印の向きを確認する。反例（counterexample）を探すときは、前件が要求する条件と、後件が要求する結果をそれぞれ確かめる。

## 4. 数学的な定義（Formal Definitions）

古典命題論理における実質含意（material implication）`P → Q` の真理値は、`P ∧ ¬Q` の真理値を反転したものと等しい。

Leanでは、`P Q : Prop` のとき、`P → Q` の証明は `P` の証明を受け取って `Q` の証明を返す関数として書ける。含意の導入（implication introduction）では、`intro` で前件の証明を仮定に加え、後件をゴールにする。含意の除去（implication elimination）では、含意の証明に前件の証明を適用して、後件の証明を得る。`exact` には現在のゴールの型に合う項を渡す。

## 5. TypeScript との対応

`implies` は前件・後件の真理値を `boolean` として受け取り、その組に対する含意の真理値を返す。Leanの `P → Q` では、関数が受け取る値と返す値はそれぞれの命題の証明になる。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、Aの真理値表（3分）、BのTypeScript実装とテスト（5分）、CのLeanの型の観察（2分）、DのLeanの証明（6分）に取り組む。

## 7. 達成条件（Acceptance Criteria）

真理値表の4行を埋め、前件が偽の場合の理由を説明する。TypeScriptで全4ケースを検査し、不変条件に違反する入力を示す。Leanで2つの関数の型と `intro` 前後の仮定・ゴールを記録し、3定理を `sorry` や独自公理に頼らず証明して個別検証を通す。

## 8. 理解度テスト（Comprehension Test）

4分。講師がチャットで出題する。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — Propositions and Proofs「Propositions as Types」「Working with Propositions」](https://lean-lang.org/theorem_proving_in_lean4/propositions_and_proofs.html)
