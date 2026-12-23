# 第012回 集合演算（Set Operations）

28分。復習3分、解説6分（第3〜5節）、実践16分、理解度確認3分。

## 1. 学習目標（Learning Objectives）

- ある要素を結果に含めるか、元の集合への所属から判断できる。
- 入力を保つ集合演算を実装し、要素の順序に左右されないテストを書ける。
- Lean で集合演算を定義し、任意の自然数について包含を証明できる。

## 2. 前提知識（Prerequisites）｜復習3分

[第011回](../011-sets/README.md)の所属（membership）と包含（inclusion）を振り返る。
`A : NatSet` と `n : Nat` に対し、`A n` とその証明項の違いを説明しよう。
次に `subset A B` を展開し、任意の要素について何を示す必要があるか確認する。

## 3. 概念の解説（Concepts）

二つの講座の受講者名簿を考える。どちらかの講座に参加した人への案内と、
両方を受講した人への修了証では、対象者の選び方が違う。
まず一人に注目し、二つの名簿に名前があるかを調べよう。
両方に載っていても、集合の中では一人として数える。

欠席者を探すときは、誰を候補にするかも決める必要がある。
申込者全員を候補とする場合と、全校生徒を候補とする場合で、同じ出席簿から何が変わるだろうか。

## 4. 数学的な定義（Formal Definitions）

全体集合（universal set）を U とし、A, B ⊆ U とする。各演算の結果は次の条件を満たす要素からなる。

| 演算 | 記法 | 要素を選ぶ条件 |
| --- | --- | --- |
| 和集合（union） | A ∪ B | 少なくとも一方に属する |
| 共通部分（intersection） | A ∩ B | 両方に属する |
| 差集合（difference） | A ∖ B | A の要素から B にも属するものを除く |
| 補集合（complement） | Aᶜ | U のうち A に属さない |

集合の等しさは、すべての x ∈ U について所属が一致すること、すなわち
「x ∈ S ↔ x ∈ T」で定まる。空集合（empty set）∅ には要素が一つもない。

## 5. TypeScript との対応

`a.has(x)` で所属を調べ、`add` で結果に要素を加える。
`ReadonlySet<number>` は入力を読み取るための型で、戻り値には `Set<number>` を使う。
結果と入力の要素が一致する場合にも、同じオブジェクトを返していないか確認しよう。

## 6. 実践演習（Exercises）｜16分

[演習と記録表](exercise.md)に沿って進める。

| 時間 | 課題 |
| --- | --- |
| A・3分 | 有限集合で7つの演算結果を記録する |
| B・5分 | [3関数](../../typescript/exercises/012-set-operations/set-operations.ts)と[18テスト](../../typescript/exercises/012-set-operations/set-operations.test.ts)を完成させる |
| C・3分 | [Lean](../../lean/Exercises/L012SetOperations.lean)で4演算を定義し、引数を渡すごとに型を観察する |
| D・5分 | 同じファイルで3定理を証明し、操作前後の変化を記録する |

## 7. 達成条件（Acceptance Criteria）

- A・C・D の記録を埋め、演算結果と証明の各操作を説明できる。
- B の18件すべてで集合の一致、新しい参照、両入力の非破壊を確認できる。
- Lean の4定義と3証明を完成させ、厳格検証と公理依存の監査を含む個別検証が通る。
- 理解度テストと講師レビューに合格し、学習者本人が完了を承認する。

## 8. 理解度テスト（Comprehension Test）｜3分

1. x ∈ A ∖ B の所属条件を、A と B への所属を使った論理式で表せ。
2. A ∖ B と B ∖ A は常に等しいか。方向の違いを示す反例を作り、両者を区別する要素を挙げよ。
3. `A B : NatSet`、`n : Nat` とし、`h` を n が共通部分に属することの証明とする。`intersection A B n`、`h`、`And.right h` の型をそれぞれ答えよ。
4. `Nat → Prop` と `Set<number>` が表現できる集合の範囲を、要素の種類と集合の大きさから比較せよ。
5. 任意の `A B : NatSet` について `subset (intersection A B) (union A B)` を証明せよ。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 第3章](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/) の「Conjunction」「Disjunction」「Negation and Falsity」で論理結合子と証明項を確認する。
- [ECMAScript 言語仕様の Set Objects](https://tc39.es/ecma262/multipage/keyed-collections.html#sec-set-objects) の「Set.prototype.add」「Set.prototype.has」で要素の追加と所属判定を確認する。
