# 第003回の演習

第001回の命題と真理値、第002回の `#check` と `#eval` を復習しておく。管理画面へのアクセスは、利用者が認証済みであり、かつ管理権限を持つ場合に限り許可する。

## 真理値表（3分）

認証の有無と管理権限の有無を入力列、許可の有無を出力列として、4行の真理値表を作る。各行の出力を仕様から決める。

## TypeScript（6分）

1. [実装ファイル](../../typescript/exercises/003-conjunction/conjunction.ts)の `canAccessAdmin` を仕様どおりに実装する。
2. [テストファイル](../../typescript/exercises/003-conjunction/conjunction.test.ts)の各行に真理値表の期待値を追加する。コールバックで関数を呼び、戻り値を期待値と比較するアサーション（assertion）を書いて、未実装の例外を置き換える。

## Lean（7分）

1. 最初の2分で、[Lean ファイル](../../lean/Exercises/L003Conjunction.lean)に一時的に `#check (true && false)` と `#check ((3 = 3) ∧ (4 = 5))` を書き、表示される型を記録する。`#eval (true && false)` と `#eval (decide ((3 = 3) ∧ (4 = 5)))` も試し、表示結果と `decide` の役割を説明する。
2. 残り5分で `twoFacts`、`combine`、`extractRight` の `sorry` を自分の証明に置き換える。各定理でゴールと仮定を InfoView で確認し、どの証拠が手元にあり、どの証拠を作る必要があるか考える。

## 実行手順と達成条件

セットアップ済みのリポジトリルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs all --lesson 003-conjunction
```

真理値表の4行と Lean の型・評価結果を説明できること。TypeScript の全4ケースで各期待値をアサーションし、Lean の3定理を `sorry` や独自公理に頼らず証明して、個別検証を通すこと。

## 演習A：自然言語と論理式
\(P\)：ユーザーは18歳以上である。
\(Q\)：ユーザーは本人確認を完了している。

- 17歳 完了 P \and Q は 偽
- 18歳 完了	P \and Q は 真
- 18歳 未完了 P \and Q は 偽
- 17歳 未完了 P \and Q は 偽

## 演習C：Leanの型と評価結果

### 型の確認

- `#check (true && false)` の結果： Expected type Bool , true && false : Bool
- `#check ((2 = 2) ∧ (7 = 7))` の結果： Expected type Nat, 2 = 2 ∧ 7 = 7 : Prop

### 評価結果

- `#eval (true && false)` の結果： false
- `#eval (decide ((2 = 2) ∧ (7 = 7)))` の結果： true

### 考察

- `decide` の役割： 命題を検証する 
- `Bool` と `Prop` の違い： 実行結果と命題の違い