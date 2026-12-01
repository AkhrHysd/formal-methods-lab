# 第004回 論理和（Disjunction）

30分（復習3分、解説7分、実践16分、理解度確認4分）。

## 1. 学習目標（Learning Objectives）

包含的ORと排他的ORを区別し、仕様を真理値表とTypeScriptのテストで表現する。短絡評価の動作を説明し、Leanで論理和の導入と除去を使う。

## 2. 前提知識（Prerequisites）

復習3分で、第001回の命題と真理値、第003回の論理積と導入・除去を振り返る。Vitestの基本操作とLeanの `#check`、`#eval`、InfoViewの使い方を前提とする。[第001回](../001-proposition/README.md)・[第003回](../003-conjunction/README.md)

## 3. 概念の解説（Concepts）

「または」には、少なくとも一方が成り立てばよい包含的OR（inclusive OR）と、ちょうど一方だけが成り立つことを求める排他的OR（exclusive OR、XOR）がある。両方が真のとき、包含的ORは真、排他的ORは偽になる。

## 4. 数学的な定義（Formal Definitions）

命題 `P` と `Q` の論理和を `P ∨ Q` と書く。少なくとも一方が真である場合に真となる包含的ORであり、Leanでは `P ∨ Q` は `Prop` に属する。

- 左の導入規則（left introduction）では、`P` の証明から `P ∨ Q` の証明を得る。
- 右の導入規則（right introduction）では、`Q` の証明から `P ∨ Q` の証明を得る。
- 除去規則（elimination）では、`P ∨ Q` の証明を使い、`P` を仮定する枝と `Q` を仮定する枝のそれぞれで同じ結論 `R` を示す。どちらの枝でも `R` が従うので、`R` を結論にできる。この手順を場合分け（proof by cases）と呼ぶ。

## 5. TypeScript との対応

両オペランドが `boolean` のとき、`||` は包含的ORと同じ真理値を返す。JavaScriptの実行時には、左辺を先に評価し、その値が真とみなされる（truthy）場合は左辺の値をそのまま返す。偽とみなされる（falsy）場合は右辺を評価し、その値を返す。左辺がtruthyのとき右辺の評価を省く動作を短絡評価（short-circuit evaluation）と呼ぶ。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、Aの真理値表（3分）、BのTypeScript実装とテスト（5分）、CのLeanの型と評価結果の観察（2分）、DのLeanの証明（6分）に取り組む。

## 7. 達成条件（Acceptance Criteria）

仕様に沿って真理値表の4行を埋め、排他的ORを使った場合の問題点を説明する。TypeScriptで全4ケースの戻り値を検査し、短絡評価と戻り値を説明する。Leanの型と評価結果を記録し、3定理を `sorry` や独自公理に頼らず証明して個別検証を通す。理解度テストと講師レビューで判断の根拠を説明する。

## 8. 理解度テスト（Comprehension Test）

4分。講師が別途出題する。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — 3.3.2 Disjunction](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/#disjunction)
- [ECMAScript 2026 — 13.13 Binary Logical Operators](https://tc39.es/ecma262/2026/#sec-binary-logical-operators)
