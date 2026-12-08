# 第009回 存在量化子（Existential Quantifier）

30分（復習3分、解説7分、実践16分、理解度確認4分）

## 1. 学習目標（Learning Objectives）

- 存在命題を読み、証人（witness）と、その証人が条件を満たす証明（proof）を区別できる。
- 存在命題を導入・除去し、取り出した証人に全称命題を適用できる。
- 有限配列について、要素の存在判定と最初の証人の探索を実装できる。

## 2. 前提知識（Prerequisites）

復習では [第007回の述語](../007-predicate/README.md) と [第008回の全称量化子](../008-universal-quantifier/README.md) を振り返る。述語に値を渡すと命題が得られ、全称命題の証明に値を渡すと、その値についての証明が得られる。

## 3. 概念の解説（Concepts）

「未読のメッセージが少なくとも1件ある」と示すには、1件のメッセージを挙げ、それが未読であることを示せばよい。そのメッセージが証人になる。未読のメッセージが複数あっても、存在命題の証明には1件で足りる。

## 4. 数学的な定義（Formal Definitions）

`∃ n : Nat, P n` は、述語 `P` を満たす自然数が少なくとも一つ存在するという命題。

- 導入（introduction）では、型が `Nat` の証人と、その証人に述語を適用した命題の証明を `Exists.intro` に渡す。
- 除去（elimination）では、存在命題の証明から `obtain` で証人と対応する証明を局所的に取り出し、ゴールを示すために使う。

`exact` は現在のゴールの型に合う証明項を渡し、`have` は途中の証明項に名前を付ける。具体的で決定可能な命題は `decide` で示せる。全称命題の証明には関数適用で値を渡せる。

## 5. TypeScript との対応

`anySatisfy` は入力配列の中に条件を満たす値があるかを真偽値で返す。`findWitness` は配列順で最初に条件を満たした値を返す。探索の範囲は渡された有限配列。Lean 側の `∃ n : Nat, P n` では範囲が自然数全体で、命題に順序の指定は含まれない。

## 6. 実践演習（Exercises）

[演習と記録欄](exercise.md) を使う。

| 演習 | 時間 | 内容 |
| --- | --- | --- |
| A | 3分 | 存在命題を読み、真偽と証人または成立しない理由を記録する |
| B | 5分 | TypeScript の2関数と10テストを完成させる |
| C | 3分 | Lean の `#check` で型を観察する |
| D | 5分 | Lean の3定理を証明し、ゴールと局所コンテキストを記録する |

## 7. 達成条件（Acceptance Criteria）

演習A〜Dの記録を埋め、TypeScript の10テストと Lean の3定理を完成させ、演習指定の個別検証を通す。

## 8. 理解度テスト（Comprehension Test）

実践の後、講師がチャットで出題する（4分）。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — Chapter 4.4 The Existential Quantifier](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/#the-existential-quantifier)
