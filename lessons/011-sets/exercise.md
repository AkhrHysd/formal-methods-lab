# 011-sets 実践演習（16分）

前提は[授業の第2〜5節](README.md)とセットアップ済みの Dev Container。
このファイルに観察を記録し、リンク先の演習ファイルを編集する。コマンドはリポジトリのルートから実行する。

## A 真偽を記録する（3分）

A = {1, 3, 5}、B = {1, 2, 3, 4, 5}、C = {2, 4} とする。
7行すべてに真偽と短い理由を書く。包含が偽なら反例を一つ挙げる。

| 式 | 真偽 | 理由・反例 |
| --- | --- | --- |
| 3 ∈ A | True | — |
| 4 ∈ A | False | — |
| A ⊆ B | True | — |
| B ⊆ A | False | — |
| C ⊆ B | True | — |
| ∅ ⊆ A | True | — |
| A ⊆ ∅ | False | — |

学習者が共有した当時の真偽回答を転記。講師評価は7問全問正解。
「—」は今回共有された記録に理由・反例の記載がないことを示す。

## B 有限集合の包含を判定する（5分）

1. [sets.test.ts](../../typescript/exercises/011-sets/sets.test.ts) の5組の配列はそれぞれ集合 a、b の要素を表す。実装を見る前に a ⊆ b の真偽を決め、各行に期待値を追加する。
2. テストの引数で期待値も受け取り、仮の例外を自分のアサーション（assertion）に置き換える。実行結果から期待値を作らない。
3. [sets.ts](../../typescript/exercises/011-sets/sets.ts) の例外を置き換え、a ⊆ b のとき、かつそのときに限り真を返す。入力を変更せず、`for...of` と `has` を使う。`isSubsetOf` は禁止。5件すべての成功を確認する。

```sh
source scripts/env.sh
node scripts/verify.mjs typescript --lesson 011-sets
```

## C 型を予想して観察する（3分）

[L011Sets.lean](../../lean/Exercises/L011Sets.lean) の定義と変数宣言を読む。
まず予想欄を埋め、次に `section Observation` 内に自分で `#check` を8件書く。
表示された型をそのまま記録し、予想と表記が違う場合は定義を展開して比べる。

| 式 | 型の予想 | 実機で観察した型 |
| --- | --- | --- |
| `A` | NatSet | NatSet |
| `A n` | Prop  | Prop |
| `member n A` | Prop | Prop |
| `ha` | member n A | member n A |
| `subset A B` | Prop | Prop |
| `h` | subset A B | subset A B |
| `h n` | A n → B n | A n → B n |
| `h n ha` | B n | B n |

```sh
(cd lean && lake env lean Exercises/L011Sets.lean)
```

## D 包含の性質を証明する（5分）

同じ Lean ファイルで各 `sorry` を自分の証明に置き換える。定義と定理の型は維持する。
使える道具は `intro`、`exact`、`have`、`fun`、関数適用のみ。
Infoview で操作の直前と直後を確認し、操作ごとに行を足す。局所コンテキスト（local context）には名前と型を書く。
ゴール（goal）が閉じたらその旨を記録する。

以下は提出済みの3証明を Dev Container の Lean で再確認した記録。
各操作直前の `trace_state` 出力と証明の成功に基づく。局所コンテキストの「同左」は操作前と同じ内容を指す。

| 定理 | 操作 | 前のゴール | 前の局所コンテキスト | 後のゴール | 後の局所コンテキスト |
| --- | --- | --- | --- | --- | --- |
| subsetRefl | `intro a` | `subset A A` | `A : NatSet` | `A a → A a` | 同左に `a : Nat` を追加 |
| subsetRefl | `intro b` | `A a → A a` | `A : NatSet`, `a : Nat` | `A a` | 同左に `b : A a` を追加 |
| subsetRefl | `exact b` | `A a` | `A : NatSet`, `a : Nat`, `b : A a` | 閉じた | — |
| memberTransfer | `exact h n ha` | `member n B` | `A B : NatSet`, `h : subset A B`, `n : Nat`, `ha : member n A` | 閉じた | — |
| subsetTrans | `intro n` | `subset A C` | `A B C : NatSet`, `hab : subset A B`, `hbc : subset B C` | `A n → C n` | 同左に `n : Nat` を追加 |
| subsetTrans | `intro ha` | `A n → C n` | `A B C : NatSet`, `hab : subset A B`, `hbc : subset B C`, `n : Nat` | `C n` | 同左に `ha : A n` を追加 |
| subsetTrans | `exact hbc n (hab n ha)` | `C n` | `A B C : NatSet`, `hab : subset A B`, `hbc : subset B C`, `n : Nat`, `ha : A n` | 閉じた | — |

## 最終確認

```sh
node scripts/verify.mjs all --lesson 011-sets
```

未実装の例外や未証明の警告が残っている間は失敗する。記録表を埋め、5件のテストと3定理の公理依存監査を含む個別検証が通ったら、授業の理解度テストに進む。
