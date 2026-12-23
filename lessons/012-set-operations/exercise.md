# 第012回 集合演算の演習と記録（16分）

[授業の第2〜5節](README.md)を復習し、セットアップ済みの Dev Container を使う。
このファイルの表と各リンク先を編集する。コマンドはリポジトリのルートから実行する。

## A. 要素を書き出す（3分）

U = {1, 2, 3, 4, 5, 6, 7}、A = {1, 3, 5}、B = {3, 4, 5, 6} とする。
補集合の全体集合は U とする。各結果を集合の記法で書こう。

第012回 演習A
A ∪ B = 1,3,4,5,6
A ∩ B = 3,5
A ∖ B = 1
B ∖ A = 4,6
Aᶜ = 2,4,6,7
A ∩ ∅ = 1,3,5
A ∪ ∅ = ∅


## B. 有限集合を操作する（5分）

1. [set-operations.test.ts](../../typescript/exercises/012-set-operations/set-operations.test.ts) の6組について、和集合、共通部分、左から右を引く差集合の期待値を自分で導き、各行に追加する。実装の出力を期待値に使わない。
2. テストで演算に対応する期待値を受け取り、仮の例外を自分のアサーション（assertion）に置き換える。18件それぞれで、要素の順序に依存せず集合として等しいこと、結果がどちらの入力とも別のオブジェクトであること、両入力の内容が実行前と変わらないことを検査する。
3. [set-operations.ts](../../typescript/exercises/012-set-operations/set-operations.ts) の `union`、`intersection`、`difference` を実装する。`difference(a, b)` の向きは a ∖ b。引数は両方とも `ReadonlySet<number>` のまま、毎回新しい `Set<number>` を返す。入力を変更せず、`for...of`、`has`、`add` を使う。組み込みの集合演算メソッドは禁止。

```sh
source scripts/env.sh
node scripts/verify.mjs typescript --lesson 012-set-operations
```

## C. 演算を定義し、型を観察する（3分）

[L012SetOperations.lean](../../lean/Exercises/L012SetOperations.lean) の4定義の `sorry` を置き換える。
ここでは全体集合を自然数全体とする。`NatSet` と `subset`、宣言の型は維持する。
`section Observation` 内に各式の `#check` を追加し、表示された型を記録する。

| 式 | 観察した型 |
| --- | --- |
| `union` | |
| `union A` | |
| `union A B` | |
| `union A B n` | |

```sh
(cd lean && lake env lean Exercises/L012SetOperations.lean)
```

## D. 包含を証明する（5分）

同じ Lean ファイルの3定理を自分で証明する。Infoview で操作の直前と直後を確認し、
操作ごとに行を追加する。局所コンテキスト（local context）には名前と型を書き、
ゴール（goal）が閉じたらその旨を記録する。

| 定理 | 操作 | 前のゴール | 前の局所コンテキスト | 後のゴール | 後の局所コンテキスト |
| --- | --- | --- | --- | --- | --- |
| intersectionSubsetLeft | | | | | |
| subsetUnionLeft | | | | | |
| differenceSubsetLeft | | | | | |

## 達成条件と最終確認

```sh
node scripts/verify.mjs lean --lesson 012-set-operations
node scripts/verify.mjs all --lesson 012-set-operations
```

仮の例外や `sorry` が残る間は該当する検証が失敗する。
A の7問、C の4式、D の全操作を記録し、B の18テスト、Lean の4定義・3定理の厳格検証、
証明監査を含む個別検証が通ったら、[理解度テスト](README.md)と講師レビューに進む。
