# 第011回 集合と所属関係（Sets and Membership）

28分。復習3分、解説6分、実践16分、理解度確認3分。

## 1. 学習目標（Learning Objectives）

要素の所属と集合どうしの包含を区別し、部分集合の判定を TypeScript で実装する。
Lean では所属の証拠を使って、任意の自然数集合について包含の性質を証明する。

## 2. 前提知識（Prerequisites）｜復習3分

第007〜010回の述語（predicate）、全称量化（universal quantification）、含意（implication）を使う。
紙に `P : Nat → Prop`、`k : Nat`、`p : P k` と書き、述語・引数・命題・証明項を指さして区別しよう。
次に、関数へ引数を一つ渡したとき、残る引数を型からどう読み取るか思い出そう。

## 3. 概念の解説（Concepts）｜3〜5節で6分

駅番号を自然数で表す。ある列車の停車駅を、次の二通りで指定してみよう。

- 外延的表現（roster notation）では要素を列挙する。例は D = {0, 2, 4}。
- 内包的表現（set-builder notation）では条件を書く。例は D = {n ∈ ℕ ∣ n は偶数かつ n < 6}。

どの駅番号を尋ねても答えが一致するので、両者は同じ集合（set）を表す。
列挙の順序や重複は集合を変えない。上限を外して偶数全体を扱うときも、条件なら有限の式で書ける。

「駅番号 2 は停車駅か」は所属（membership）を問い、「普通列車は急行の全停車駅に停まるか」は
部分集合（subset）の関係を問う。後者では、どちらの列車の停車駅を一つずつ調べるかが重要になる。

## 4. 数学的な定義（Formal Definitions）

| 記法 | 読み方・意味 |
| --- | --- |
| x ∈ S | x は S の要素である。S を条件で表すと、その条件を x が満たす。 |
| ∅ | 空集合（empty set）。要素を一つも持たない。 |
| S ⊆ T | S の要素はすべて T にも属する。同じ集合も許す。 |
| S ⊆ S | 反射性（reflexivity）。各集合は自身に含まれる。 |
| S ⊆ T かつ T ⊆ U なら S ⊆ U | 推移性（transitivity）。二つの包含を同じ要素についてつなげる。 |

包含を否定するには、左側にだけ属する要素を一つ示せばよい。この要素を反例（counterexample）と呼ぶ。

Lean では集合を所属条件として扱う。`member k D` は定義を展開すると述語適用 `D k` になる。
「駅番号 k に停車する」という命題と、それが成り立つ証拠を区別しよう。
今回は Lean 標準環境で教材内の定義だけを使う。

## 5. TypeScript との対応

`ReadonlySet<number>` は有限個の値を保持し、`has` は所属を `boolean` で返す。
この演習では自然数の例だけを入力する。`number` 自体は負数や小数も許す。
Lean の述語は無限集合も表せる。述語を与えただけで、全要素の列挙や真偽の計算ができるとは限らない。

## 6. 実践演習（Exercises）｜16分

[演習と記録表](exercise.md)を開く。A 真偽判定3分、B [実装](../../typescript/exercises/011-sets/sets.ts)と
[テスト](../../typescript/exercises/011-sets/sets.test.ts)5分、C [Lean](../../lean/Exercises/L011Sets.lean) の型観察3分、D 同ファイルの証明5分。

## 7. 達成条件（Acceptance Criteria）

真偽7件、型予想と観察8件、3定理の操作記録を埋める。5ケースの期待値を仕様から決め、
テストと個別検証（証明監査を含む）に合格する。有限のテストと一般の証明が保証する範囲を説明し、
理解度テストと講師レビューを受ける。

## 8. 理解度テスト（Comprehension Test）｜3分

1. NatSet の定義を展開した型は何か。
2. S : NatSet のとき、S 3 の型は何か。
3. A ⊆ B を全称量化子と含意で表現せよ。
4. h : subset A B、n : Nat のとき h n の型は何か。
5. 空集合が任意の集合の部分集合になる理由を述べよ。

## 9. 参考文献（References）

- [Mathematics in Lean 第4章](https://leanprover-community.github.io/mathematics_in_lean/C04_Sets_and_Functions.html) の「Sets」。集合の記法と包含の説明を参照。Mathlib の導入は不要。
- [Theorem Proving in Lean 4 第4章](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/) の「The Universal Quantifier」。全称命題の証明と関数適用を復習する。
