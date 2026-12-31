# 第013回 証明の構造（Structure of Proofs）

28分。復習3分、解説6分（第3〜5節）、実践16分、理解度確認3分。

## 1. 学習目標（Learning Objectives）

- `Γ ⊢ P` を読み、今使える仮定と、これから示す結論を区別できる。
- 推論の各段階で、どの前提にどの推論規則を使ったか説明できる。
- Lean のタクティクモード（tactic mode）と項モード（term mode）で同じ推論を表し、両者の対応を説明できる。

## 2. 前提知識（Prerequisites）｜復習3分

[第012回の集合演算](../012-set-operations/README.md)で扱った所属を思い出そう。
`A : Nat → Prop`、`n : Nat`、`ha : A n` とする。`A`、`A n`、`ha` のうち、
どれが集合、命題、証明項（proof term）だろうか。
次に、前回の証明で `intro` の直前と直後に Infoview のどこが変化したか、記録を見直そう。

## 3. 概念の解説（Concepts）

証明の途中で手が止まったら、「今何が使えるか」と「何を示せばよいか」を分けて読む。
たとえば、前回の和集合への所属を示す途中では、次のような状態が現れる。

```text
A B : Nat → Prop
n : Nat
ha : A n
⊢ A n ∨ B n
```

| Infoview の表示 | 読み方 |
| --- | --- |
| `⊢` より上の全体 | 局所コンテキスト（local context）Γ。この位置で使える名前と型が並ぶ。 |
| `A B : Nat → Prop`、`n : Nat` | 集合や自然数を表す局所変数（local variables）。 |
| `ha : A n` | 仮定（assumption）として使える、所属命題 `A n` の証明。 |
| `⊢ A n ∨ B n` | 示したい結論（conclusion）。証明を進めている間は現在のゴール（goal）として表示される。 |

上の例で `B` という集合には名前がある。では、`n` が `B` に属するという証拠も手元にあるだろうか。
名前の右側の型まで読んで確かめよう。

## 4. 数学的な定義（Formal Definitions）

**判断（judgment）** `Γ ⊢ P` は「ガンマのもとで P が導ける」と読む。
`⊢` はターンスタイル（turnstile）。`P` は命題で、判断全体はその命題をどの前提から導けるかを述べる。
Infoview に現れた時点では、その判断を示す作業がまだ残っている。

**推論規則（inference rule）** は、前提となる判断から結論となる判断へ進む一歩を定める。
たとえば含意の導入（implication introduction）は次の規則で表す。

$$
\frac{\Gamma,\, A \vdash B}{\Gamma \vdash A \to B}
\quad (\to I)
$$

横線の上が前提、下が結論。上では一時的に A を仮定する。下ではその仮定を解除（discharge）し、
元の Γ のもとで含意を得る。下から読むと、含意を示すために次に何を示せばよいかが分かる。

**自然演繹（natural deduction）** では、仮定を出発点に、論理結合子を組み立てる導入規則
（introduction rule）や、その結合子を含む証明を使う除去規則（elimination rule）を組み合わせる。
各規則の前提に、その前提を導いた過程をつなぐと **導出木（derivation tree）** になる。
一番下の根が最終結論で、必要な前提が複数あれば上に向かって枝分かれする。

Lean では `have` で中間証明に名前を付け、`exact` でゴールの型に合う項を渡せる。
1つの項が何段もの推論を含むこともある。記録するときは、タクティク名に加えて、
その項がどの証拠を受け取り、何の証拠を作ったかを追おう。

## 5. TypeScript との対応

戻り値の型を明記した関数を書く場面を考える。関数の中で参照できる引数や局所変数とその型が Γ に、
`return` に渡す式に期待される型がゴールに対応する。途中の式を `const` に束縛すると、
戻り値の型を保ったまま、後続の式で使える名前が増える。Lean の `have` でもこの変化を観察できる。

## 6. 実践演習（Exercises）｜16分

[演習と記録表](exercise.md)と [L013ProofStructure.lean](../../lean/Exercises/L013ProofStructure.lean) を開く。

| 時間 | 課題 |
| --- | --- |
| A・4分 | 5つの推論の妥当性を判断し、根拠を書く。 |
| B・8分 | 2定理をタクティクモードで証明し、操作前後の Γ とゴール、使った推論規則を記録する。 |
| C・4分 | B の含意を項モードで証明し、2つの書き方の対応を説明する。 |

## 7. 達成条件（Acceptance Criteria）

- A の各判断を推論規則または反例で説明できる。
- B の全操作を記録し、C の項と B の証明手順の対応を自分の言葉で説明できる。
- 指定の方法で3定理を証明し、Lean の厳格検証と公理依存の監査を含む個別検証に成功する。
- 理解度テストと講師レビューに合格し、学習者本人が完了を承認する。

## 8. 理解度テスト（Comprehension Test）｜3分

実践後に講師が出題する。以下は講師用の記入欄。

| 番号 | 問題文 |
| --- | --- |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |

## 9. 参考文献（References）

- [Logic and Proof 第3章](https://leanprover-community.github.io/logic_and_proof/natural_deduction_for_propositional_logic.html) §3.1「Derivations in Natural Deduction」で規則の読み方、導出木、仮定の解除を確認する。
- [Theorem Proving in Lean 4 第3章](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/) §3.1「Propositions as Types」と §3.4「Introducing Auxiliary Subgoals」で証明項と中間証明を確認する。
- [Theorem Proving in Lean 4 第5章](https://lean-lang.org/theorem_proving_in_lean4/Tactics/) §5.1「Entering Tactic Mode」で局所コンテキストとゴールの表示を確認する。
