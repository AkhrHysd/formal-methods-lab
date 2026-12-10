# 第010回 量化子の否定（Negation of Quantifiers）

30分（復習3分、解説7分、実践16分、理解度確認4分）

## 1. 学習目標（Learning Objectives）

- 量化された命題の否定を、述語に否定がかかる形で表せる。
- 構成的論理（constructive logic）で証明できる方向を説明できる。
- 有限配列の探索と、任意の述語についての証明の違いを説明できる。

## 2. 前提知識（Prerequisites）

第002回の否定、第006回の同値、第007〜009回の述語と量化を使う。
復習では、全称命題を特定の値に適用する操作と、存在命題から証人（witness）と証明項を取り出す操作を思い出す。

## 3. 概念の解説（Concepts）

存在命題を否定するには、候補が条件を満たすと仮定したときに矛盾が生じることを、任意の候補について示す。全称命題を否定するには、条件を満たさない値を一つ示せば十分で、その値が反例（counterexample）になる。

全称命題の否定を仮定として受け取ったとき、その仮定は全称命題の証明を矛盾に変える関数として使える。そこから反例の値と、その値が条件を満たさない証明を得る方向には、任意の述語について一般に古典論理（classical logic）が必要になる。排中律（law of excluded middle）は、その方向の証明に使える古典原理の一つ。

## 4. 数学的な定義（Formal Definitions）

台となる型を `α`、述語を `P : α → Prop` とする。否定 `¬ Q` は `Q → False`。

| 関係 | 成り立つ範囲 |
| --- | --- |
| `¬ (∃ x : α, P x) ↔ (∀ x : α, ¬ P x)` | 両方向とも構成的に証明できる |
| `(∃ x : α, ¬ P x) → ¬ (∀ x : α, P x)` | 構成的に証明できる |
| `¬ (∀ x : α, P x) → (∃ x : α, ¬ P x)` | 任意の述語について一般に古典論理が必要 |

## 5. TypeScript との対応

密な有限配列では、`some` が「条件を満たす要素が存在する」を、`every` が「すべての要素が条件を満たす」を判定する。述語が純粋で必ず停止するなら、有限個の要素を調べて反例の有無を判定できる。Lean の `Nat → Prop` は、各入力について判定方法が利用できることを仮定せず、定義域には自然数全体が含まれる。

## 6. 実践演習（Exercises）

| 演習 | 時間 | 内容 |
| --- | --- | --- |
| A | 3分 | 管理者についての量化命題を否定し、空配列を考える |
| B | 5分 | [TypeScript の2関数](../../typescript/exercises/010-quantifier-negation/quantifier-negation.ts)と[テスト10件](../../typescript/exercises/010-quantifier-negation/quantifier-negation.test.ts)を書く |
| C | 3分 | [Lean の型を観察する](../../lean/Exercises/L010QuantifierNegation.lean) |
| D | 5分 | [Lean の3定理](../../lean/Exercises/L010QuantifierNegation.lean)を証明し、公理依存を確認する |

課題と記録欄は [exercise.md](exercise.md) を使う。

## 7. 達成条件（Acceptance Criteria）

- A・Cの回答と、Dの各操作前後のゴールおよび局所コンテキストを記録する。
- Bの10テストで仕様から求めた期待値と、`some` / `every` を使った別表現との一致を確認する。
- Dの3定理を指定の道具で証明し、`#print axioms` の結果を講師レビューに提出する。
- 個別検証を通し、理解度テストと講師レビューを受ける。

## 8. 理解度テスト（Comprehension Test）

1. 任意の `k : Nat` と `h : ∀ n : Nat, ¬ P n` がある。 `h k` の型を、否定を展開した関数型で書くとどうなるか。
2. 「全員が管理者である」の否定と、「全員が管理者ではない」を区別できる最小の非空の例を作り、真偽を説明せよ。後者は「各人が管理者ではない」という意味とする。
3. ある自然数が反例だと示すには、値に加えて何を証明する必要があるか。
4. 有限配列で反例を探索できることから、任意の `P : Nat → Prop` に対して全称の否定から反例を構成できると言えるか。理由を述べよ。

## 9. 参考文献（References）

- 否定と同値は「Propositional Logic」、排中律は「Classical Logic」を参照。[Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)
- 全称の導入と適用、存在の導入と除去は「The Universal Quantifier」「The Existential Quantifier」を参照。[Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)
