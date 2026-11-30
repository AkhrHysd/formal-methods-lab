# 第003回 論理積（Conjunction）

28分（復習3分、解説6分、実践16分、理解度確認3分）。

## 1. 学習目標（Learning Objectives）

論理積の真理値表（truth table）を作り、条件判定の仕様を TypeScript のテストで検査する。Lean でブール値の評価と命題の証明を区別し、論理積の導入（introduction）と除去（elimination）を使う。

## 2. 前提知識（Prerequisites）

復習3分で、[第001回](../001-proposition/README.md)の命題と真理値、[第002回](../002-negation/README.md)の否定と Lean の `#check` を振り返る。Vitest のテスト実行と Lean の InfoView の基本操作を前提とする。

## 3. 概念の解説（Concepts）

「利用者が認証済みであり、かつ管理権限を持つ」のように、二つの命題を「かつ」で結ぶと複合命題（compound proposition）になる。真理値表では、各命題の真偽の組み合わせごとに複合命題の真偽を記録する。

## 4. 数学的な定義（Formal Definitions）

命題 `P` と `Q` の論理積を `P ∧ Q` と書く。これは `P` と `Q` がともに真である場合に限り真である。Lean では `P ∧ Q` は `Prop` に属する。証明を組み立てる方向を導入、得られた証明から成分の証明を取り出す方向を除去と呼ぶ。

## 5. TypeScript との対応

`&&` は、両オペランドが `boolean` の場合に論理積と同じ真理値を返す。JavaScript は左辺を先に評価し、左辺が falsy ならその値を返し、そうでなければ右辺を評価してその値を返す。この短絡評価（short-circuit evaluation）により、右辺に副作用（side effect）がある場合は評価順も観察の対象になる。

## 6. 実践演習（Exercises）

[演習](exercise.md)に沿って、真理値表の作成（3分）、TypeScript の実装とテスト（6分）、Lean の型と値の観察（2分）、3定理の証明（5分）を行う。

## 7. 達成条件（Acceptance Criteria）

真理値表の4行を仕様から説明し、TypeScript の全4ケースを期待値つきで検査する。Lean の観察結果を説明し、3定理を証明して個別検証を通す。理解度テストと講師レビューで根拠を説明する。

## 8. 理解度テスト（Comprehension Test）

1. `(2 < 3) ∧ (5 = 6)` の真偽を、左右の命題を根拠に説明せよ。
2. Lean でブール値の論理積と命題の論理積を `#check` すると、それぞれどの型が表示されるか。
3. Lean で `P ∧ Q` を証明するには、どの証拠をそろえる必要があるか。
4. `h : P ∧ Q` から `P` の証明を取り出すには、Lean でどのように書けるか。
5. `left() && right()` と `right() && left()` が同じ真理値を返し、副作用の結果が異なる反例を一つ挙げよ。各式は同じ初期状態から実行し、短絡評価でどの呼び出しが省かれるか説明せよ。

## 9. 参考文献（References）

- [Theorem Proving in Lean 4 — Conjunction](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/#conjunction)
- [MDN — Logical AND (&&) / Description・Short-circuit evaluation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
