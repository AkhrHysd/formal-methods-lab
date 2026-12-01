# 第004回の演習

命題と真理値、Leanの `#check` と `#eval` を復習し、リポジトリのツールをセットアップしておく。実践は合計16分。

## 演習A（3分） 真理値表

ドキュメントの所有者であるか、閲覧権限を持つ場合に閲覧を許可する。各入力の組み合わせについて、閲覧を許可するかを出力欄に記入する。

| 所有者である | 閲覧権限を持つ | 閲覧を許可する（回答欄） |
| --- | --- | --- |
| `false` | `false` | |
| `false` | `true` | |
| `true` | `false` | |
| `true` | `true` | |

排他的ORを使うと、どの入力で仕様と異なるか。その問題点を説明する。

回答欄 ____________________
true true が どちらか一方のみ真が真と評価されるため false となる。

- false
- true
- true
- true

## 演習B（5分） TypeScript

1. [実装ファイル](../../typescript/exercises/004-disjunction/disjunction.ts)の `canViewDocument` を演習Aの仕様に沿って実装する。
2. [テストファイル](../../typescript/exercises/004-disjunction/disjunction.test.ts)の4行に期待値を追加する。関数の戻り値を期待値と比較するアサーションを書き、テスト側の未実装の例外を置き換える。実装・期待値・アサーションの回答はそれぞれのファイルのTODOに記入する。
3. `false || true` と `'' || 'default'` を比較し、各式で右辺を評価するか、式の値とその型は何かを説明する。

考察の回答欄 ____________________

typescript (javascript) では || の右辺左辺はオペランドの値を返すため、文字列は文字列のまま評価される。ただしどちらも falsy なので、右辺評価に進むはず。
式の値は前者はtrue: boolean, 後者は'default': string

## 演習C（2分） Leanの型と評価結果

[Leanファイル](../../lean/Exercises/L004Disjunction.lean)の先頭に次のコマンドを一時的に書き、InfoViewの表示を記録する。

```lean
#check (false || true)
#check ((3 = 4) ∨ (8 = 8))
#eval (false || true)
#eval (decide ((3 = 4) ∨ (8 = 8)))
```

| コマンド | 表示結果（回答欄） |
| --- | --- |
| 1行目の `#check` | |　false || true : Bool
| 2行目の `#check` | |　3 = 4 ∨ 8 = 8 : Prop
| 3行目の `#eval` | |　 true
| 4行目の `#eval` | |   true

- `Bool` と `Prop` の違いの回答欄 ____________________
Boolは判定可能な命題から真偽値を計算するもの、Propは命題
- `decide` の役割の回答欄 ____________________
`decide` は証明の演算結果

## 演習D（6分） Leanで論理和を証明する

[Leanファイル](../../lean/Exercises/L004Disjunction.lean)の `fromLeft`、`fromRight`、`collapse` を証明する。証明の回答欄は各定理の `sorry` の位置にある。

`collapse` のヒント。まず `cases h` を試し、各枝の仮定とゴールをInfoViewで確認する。

各枝で確認した仮定とゴールの記録欄 ____________________
unsolved goals
case inl
P : Prop
h✝ : P
⊢ P


case inr
P : Prop
h✝ : P
⊢ P

## 実行手順と達成条件

セットアップ済みのリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 004-disjunction
```

Aの4行と排他的ORの問題点を仕様から説明できること。Bで全4ケースの期待値をアサーションで検査し、2つの式の評価を説明できること。Cの表示結果と考察を記録し、Dの3定理を `sorry` や独自公理に頼らず証明して個別検証を通すこと。配布時点では個別検証は失敗する。
