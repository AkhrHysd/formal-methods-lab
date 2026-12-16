# 第010回 補講：関数抽象・関数適用・`intro`

[第010回 量化子の否定](README.md)に付属する任意の追加練習。
28分（復習3分、解説6分、実践16分、理解度確認3分）。

## 1. 学習目標（Learning Objectives）

- Lean の論理記号を自分で入力し、式の型を `#check` で確認する。
- 関数型、関数抽象（function abstraction）、関数適用（function application）を構文から見分ける。
- `intro` が局所コンテキストとゴールをどう変えるかを、`fun` が束縛する引数と対応づける。

## 2. 前提知識（Prerequisites）

第005回の含意、第007〜010回の述語・量化子・否定を使う。`Nat` は自然数の型、`Prop` は命題の型。
復習では、述語に値を渡してできる命題と、その命題の証明項（proof term）を区別する。

## 3. 概念の解説（Concepts）

### Unicode 入力

VS Code の Lean 4 拡張を有効にした `.lean` ファイルで、バックスラッシュから始まる略記を入力し、Space で確定する。変換後の記号にカーソルを合わせると入力候補を確認できる。

| 入力 | 記号 | 英語での読み方・意味 | 日本語 |
| --- | --- | --- | --- |
| `\to` | `→` | to / implies | 関数型の矢印／含意 |
| `\forall` または `\all` | `∀` | for all | 全称量化 |
| `\exists` | `∃` | there exists | 存在量化 |
| `\neg` | `¬` | not | 否定 |
| `\iff` | `↔` | if and only if | 論理的同値 |

### 関数を書く構文

| 構文 | 役割 |
| --- | --- |
| `fun` | 関数抽象を始め、引数に名前を付けて本体の中で使えるようにする |
| `=>` | `fun` の引数と本体を区切る。半角の `=` と `>` を入力する |
| `→` | 関数型の入力側と結果側を区切る。両側が命題なら含意を表す |
| `:` | `x : T` のように名前や項の型を示す |
| `:=` | `def` や `theorem` で、宣言のヘッダーと値や証明の本体を区切る |

たとえば `def isZero : Nat → Bool := fun k => k == 0` では、`Nat → Bool` が宣言の型で、`fun k => k == 0` がその型を持つ項（term）。

### 項モードとタクティクモード

項モード（term mode）では、要求された型を持つ式を直接書く。タクティクモード（tactic mode）では、`by` から始めてゴールを変形する手順を書き、Lean が証明項を組み立てる。`exact` には、その時点のゴールの型を持つ項を渡す。

Infoview の `⊢` の上が局所コンテキスト（local context）、右側がゴール（goal）。`intro` はゴールの先頭の引数を一つ取り出し、指定した名前で局所コンテキストに加える。ゴールはその引数を受け取った後に作るべき結果の型に進む。引数の型が命題なら、追加される名前はその命題の証明項を指す。含意を引数として受け取れば、その仮定を関数として適用できる。`intro` に渡す名前は新しく導入する引数の名前で、`fun` の束縛変数に対応する。

## 4. 数学的な定義（Formal Definitions）

- `S → T → U` は `S → (T → U)` と読む。適用は逆に左からまとまり、`g u v` は `(g u) v` と読む。部分適用（partial application）では、残りの引数を受け取る関数が返る。
- 依存関数型（dependent function type）では、結果の型が入力値を参照できる。型の族 `F` に対し、`g : (x : S) → F x` と `u : S` があれば、`g u` の型は `F u`。各 `F x` が命題なら `∀ x : S, F x` は「すべての `x` について `F x` が成り立つ」という命題を表す。

## 5. TypeScript との対応

`(s: string) => (k: number) => s.repeat(k)` のように関数を返す関数を思い出す。最初の呼び出しが返した関数を次の引数で呼ぶ操作は、Lean では関数名の後ろに引数を空白区切りで並べて書ける。

## 6. 実践演習（Exercises、16分）

編集対象は [L010FunctionPractice.lean](../../lean/Exercises/L010FunctionPractice.lean)。Lean 4 拡張付きの VS Code で開く。A・B・D では型を予想してから、対応する `section` の中に自分で `#check` 文を追加し、Infoview の表示を転記する。端末で確認する場合は、リポジトリのルートから次を実行する。

```sh
source scripts/env.sh
(cd lean && lean Exercises/L010FunctionPractice.lean)
```

演習 C の `sorry` が残っている間は、その宣言に警告が出る。

### A. 記号の入力と型確認（4分）

`InputNotation` の `P : Nat → Prop` を使う。表の式を一つずつ手入力し、記号を変換した略記と型を記録する。

| 式 | 使った略記 | 型の予想 | 実機で表示された型 |
| --- | --- | --- | --- |
| `Nat → Nat` | \to | Type  | Type  |
| `∀ n : Nat, P n` | \all | Prop | Prop |
| `∃ n : Nat, P n` | \exists | Prop | Prop |
| `¬ P 3` | \neg | Prop | Prop |
| `P 3 ↔ P 4` | \iff | Prop | Prop |

### B. 関数適用と部分適用（3分）

`FunctionApplication` の `A B C : Type`、`f : A → B → C`、`a : A`、`b : B` を使う。各式について、関数の項と関数型そのものを見分けながら観察する。

| 式 | 型の予想 | 実機で表示された型 |
| --- | --- | --- |
| `f` | A → B → C | A → B → C |
| `f a` | B → C | B → C |
| `f a b` | C | C |
| `A → B → C` | Type | Type |

### C. 同じ命題を二つのモードで証明する（5分）

`keepRightTactic` は `intro` を一引数ずつ実行し、`exact` で証明を閉じる。各段階で Infoview を見てから次へ進む。`keepRightTerm` は `fun` で証明項を直接書く。`intro` で付けた名前と `fun` で束縛した名前が、どの引数に対応するかを記録する。

| 観察点 | 局所コンテキスト | ゴール |
| --- | --- | --- |
| `intro` の前 | A B : Prop | ⊢ A → B → B |
| 1回目の `intro` の後 | A B : Prop a : A | ⊢ B → B |
| 2回目の `intro` の後 | A B : Prop a : A b : B | ⊢ B |
| `exact` の後 | なし | No goals |

| 観察点 | `intro` で導入した名前 | `fun` で束縛した名前 |
| --- | --- | --- |
| 最初の引数 | a | _a |
| 次の引数 | b | ba |

### D. 依存関数型の適用（4分）

`DependentApplication` の `P Q : Nat → Prop`、`f : ∀ n : Nat, P n → Q n`、`n : Nat`、`hp : P n` を使う。引数を一つ渡すたびに、式や結果の型の中でどの名前が使われるかに注目する。

| 式 | 型の予想 | 実機で表示された型 |
| --- | --- | --- |
| `P` | Nat \to Prop | Nat \to Prop |
| `P n` | Prop | Prop |
| `hp` | P n | P n |
| `f` | ∀ (n : Nat), P n → Q n | ∀ (n : Nat), P n → Q n |
| `f n` | P n → Q n | P n → Q n |
| `f n hp` | Q n | Q n |

## 7. 達成条件（Acceptance Criteria）

- A・B・D の全行に自分で予想と表示結果を記入し、差があれば説明できる。
- C の2定理を指定のモードで `sorry` を取り除いて証明し、`intro` 前後のコンテキストとゴール、`fun` の引数との対応を記録する。

## 8. 理解度確認（Comprehension Test）

観察結果をもとに、チャットで1問ずつ確認する。

## 9. 参考文献（References）

- Unicode 入力の略記一覧。[Lean 4 VS Code 拡張の `abbreviations.json`](https://github.com/leanprover/vscode-lean4/blob/master/lean4-unicode-input/src/abbreviations.json)
- 「Function Abstraction and Evaluation」「Dependent Function Types」。[Theorem Proving in Lean 4 — Dependent Type Theory](https://lean-lang.org/theorem_proving_in_lean4/Dependent-Type-Theory/)
- 「Entering Tactic Mode」「Basic Tactics」の `intro` と `exact`。[Theorem Proving in Lean 4 — Tactics](https://lean-lang.org/theorem_proving_in_lean4/Tactics/)
