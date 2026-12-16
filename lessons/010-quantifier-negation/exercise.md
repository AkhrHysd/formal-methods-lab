# 第010回 演習と記録

実践16分。TypeScript の入力は非負の安全な整数からなる密な有限配列とし、述語は純粋で必ず停止する。Lean では任意の `P : Nat → Prop` を扱う。

## A. 量化の否定（3分）

∀ n : Nat, P n	全ての自然数が P n を満たす	全ての自然数が P n を満たすわけではない
∃ n : Nat, P n　 P n を満たす自然数が存在しない 自然数のいずれも P n を満たさない 

values.every(p) true
values.some(p) false
!values.every(p) false
!values.some(p) true

`Admin(u)` を「利用者 `u` が管理者である」とする。各命題を否定し、否定を述語側に移した論理式と、その意味を表す日本語を書く。利用者の配列が空の場合の真偽も、元の命題とその否定の両方について記録する。

| 元の命題 | 否定を述語側に移した論理式 | 否定の日本語 | 空配列での元の命題の真偽 | 空配列での否定の真偽 |
| --- | --- | --- | --- | --- |
| 全員が管理者である | ∃u, \not Admin(u) | 全員が管理者というわけではない | true | false |
| 管理者が存在する | ∀u, \not Admin(u) | 管理者が一人も存在しない | false | true |

## B. TypeScript（5分）

[関数](../../typescript/exercises/010-quantifier-negation/quantifier-negation.ts)と[テスト](../../typescript/exercises/010-quantifier-negation/quantifier-negation.test.ts)を編集する。

- `noSatisfy` は条件を満たす要素が存在しない場合に限り `true` を返す。
- `notAllSatisfy` は条件を満たさない要素が存在する場合に限り `true` を返す。
- 両関数を `for...of` で実装する。関数本体での `some`、`every`、`find` の使用は禁止。
- 偶数判定を使う各関数5ケースについて、仕様から期待値を求めて記入し、実際の結果をアサートする。さらに、同じ入力で `noSatisfy` は `some` を、`notAllSatisfy` は `every` を使った別表現の結果と一致することをアサートする。

## C. Lean の型観察（3分）

[Lean ファイル](../../lean/Exercises/L010QuantifierNegation.lean)の `section Observation` で `#check` の出力を読む。分類には、述語、証明項、コンストラクタ、論理原理など、式の役割を書く。

| 式 | 表示された型 | 分類 |
| --- | --- | --- |
| `P` | Nat → Prop | 述語 |
| `hNone` | ¬∃ n, P n　|　証明項 |
| `hEach` |  ∀ (n : Nat), ¬P n　| 　証明項|
| `hEach w` |　P w　-> False |　証明項 |
| `@Iff.intro` | ∀ {a b : Prop}, (a → b) → (b → a) → (a ↔ b) |コンストラクタ |
| `Classical.em` | (p : Prop) : p ∨ ¬p　|　論理原理 |

否定を `→ False` の形に展開した関数型も記録する。

| 式 | 否定を展開した関数型 |
| --- | --- |
| `hNone` | (∃ n, P n) → False |
| `hEach w` |(w : P w) → False |

## D. Lean の証明（5分）

[同じ Lean ファイル](../../lean/Exercises/L010QuantifierNegation.lean)の3定理を完成させる。

- D1 `notExistsToForallNot` で、存在の否定から各値についての否定を導く。
- D2 `forallNotToNotExists` で、各値についての否定から存在の否定を導く。
- D3 `notExistsIffForallNot` で、D1・D2を使って同値を証明する。

使用する道具は `intro`、`have`、`exact`、`obtain`、`Exists.intro`、`Iff.intro`、関数適用、D1・D2の定理。 `classical`、既成の量化子否定定理、自動証明タクティクは使用禁止。

操作ごとに行を追加し、InfoView で操作前後のゴールと局所コンテキスト（ローカル名と型）を記録する。

| 定理 | 操作 | 操作前のゴール | 操作前の局所コンテキスト | 操作後のゴール | 操作後の局所コンテキスト |
| --- | --- | --- | --- | --- | --- |
| D1 | intro n | ⊢ ∀ (n : Nat), ¬P n | P : Nat → Prop h : ¬∃ n, P n | ⊢ ¬P n | P : Nat → Prop h : ¬∃ n, P n n : Nat |
| D1 | intro hp | ⊢ ¬P n | P : Nat → Prop h : ¬∃ n, P n n : Nat | ⊢ False | P : Nat → Prop h : ¬∃ n, P n n : Nat hp : P n |
| D1 | have he : ∃ k : Nat, P k := Exists.intro n hp | ⊢ False | P : Nat → Prop h : ¬∃ n, P n n : Nat hp : P n | ⊢ False | P : Nat → Prop h : ¬∃ n, P n n : Nat hp : P n he : ∃ k, P k |
| D1 | exact h he | ⊢ False | P : Nat → Prop h : ¬∃ n, P n n : Nat hp : P n he : ∃ k, P k | No goals |  |
| D2 | intro he | ⊢ ¬∃ n, P n | P : Nat → Prop h : ∀ (n : Nat), ¬P n| ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n he : ∃ n, P n |
| D2 | obtain ⟨w, hw⟩ := he | ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n w : Nat hw : P w | ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n w : Nat hw : P w |
| D2 | have f : P w → False := h w | ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n w : Nat hw : P w | ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n w : Nat hw : P w f : P w → False |
| D2 | exact f hw |  ⊢ False | P : Nat → Prop h : ∀ (n : Nat), ¬P n w : Nat hw : P w f : P w → False | No goals | |
| D3 |  exact Iff.intro (notExistsToForallNot P) (forallNotToNotExists P) | ⊢ (¬∃ n, P n) ↔ ∀ (n : Nat), ¬P n | P : Nat → Prop | No goals | |

証明完成後に各 `#print axioms` の出力を確認し、古典論理の原理に依存していないことを講師レビューで確認する。

| 定理 | 公理依存の出力 |
| --- | --- |
| D1 | | 'Exercises.L010QuantifierNegation.notExistsToForallNot' does not depend on any axioms
| D2 | | 'Exercises.L010QuantifierNegation.forallNotToNotExists' does not depend on any axioms
| D3 | | 'Exercises.L010QuantifierNegation.notExistsIffForallNot' does not depend on any axioms

## 実行と達成条件

型と公理依存は Lean の InfoView または、リポジトリルートから次のコマンドで確認する。

```sh
source scripts/env.sh
(cd lean && lake env lean Exercises/L010QuantifierNegation.lean)
```

A・C・Dの記録を埋め、Bの10テストに期待値と両方の比較を加え、Dの3定理を完成させたら、ルートから個別検証を実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs all --lesson 010-quantifier-negation
```
