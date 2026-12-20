# 011-sets 実践演習（16分）

前提は[授業の第2〜5節](README.md)とセットアップ済みの Dev Container。
このファイルに観察を記録し、リンク先の演習ファイルを編集する。コマンドはリポジトリのルートから実行する。

## A 真偽を記録する（3分）

A = {1, 3, 5}、B = {1, 2, 3, 4, 5}、C = {2, 4} とする。
7行すべてに真偽と短い理由を書く。包含が偽なら反例を一つ挙げる。

| 式 | 真偽 | 理由・反例 |
| --- | --- | --- |
| 3 ∈ A | | |
| 4 ∈ A | | |
| A ⊆ B | | |
| B ⊆ A | | |
| C ⊆ B | | |
| ∅ ⊆ A | | |
| A ⊆ ∅ | | |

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

| 定理 | 操作 | 前のゴール | 前の局所コンテキスト | 後のゴール | 後の局所コンテキスト |
| --- | --- | --- | --- | --- | --- |
| subsetRefl | | | | | |
| memberTransfer | | | | | |
| subsetTrans | | | | | |

## 最終確認

```sh
node scripts/verify.mjs all --lesson 011-sets
```

未実装の例外や未証明の警告が残っている間は失敗する。記録表を埋め、5件のテストと3定理の公理依存監査を含む個別検証が通ったら、授業の理解度テストに進む。
