# 第009回 演習

前提として、述語・命題・証明項を区別し、全称命題の証明を値に適用できること。演習Bの入力は非負の安全な整数からなる密な有限配列とし、述語は純粋かつ停止する関数とする。Lean は標準環境で作業する。

## A. 存在命題を読む（3分）
∃ n : Nat, n > 100
集合 N に属するある n について、n > 100 が成立する
真
101 以上は全て成立する

∃ n : Nat, n < 0
集合 N に属するある n について、n < 0 が成立する
偽
自然数において 0 より少ない数は存在しない

∃ n : Nat, n = 0
集合 N に属するある n について、n = 0 が成立する
真
0 であれば真

∃ n : Nat, n > 3 ∧ n < 5
集合 N に属するある n について、n > 3 かつ n < 5 が成立する
真
4 であれば真

意味と真偽を記入する。成立する場合は証人と条件を満たす理由を、成立しない場合は成立しない理由を書く。

| 命題 | 意味 | 真偽 | 証人と根拠、または成立しない理由 |
| --- | --- | --- | --- |
| `∃ n : Nat, n > 100` | 全ての自然数に属するある n ついて n > 100 が成立する | 真 | 101 |
| `∃ n : Nat, n < 0` | 全ての自然数に属するある n ついて n < 0 が成立する | 偽 | 自然数において 0 より少ない数は存在しない |
| `∃ n : Nat, n = 0` | 全ての自然数に属するある n ついて n = 0 が成立する | 真 | 0 |
| `∃ n : Nat, n > 3 ∧ n < 5` | 全ての自然数に属するある n ついて n > 3 かつ n < 5 が成立する | 真 | 4 |

## B. TypeScript で証人を探す（5分）

[1, 2, 4] / anySatisfy: true / findWitness: 2
[1, 3, 5] / anySatisfy: false / findWitness: undefined
[] / anySatisfy: false / findWitness: undefined
[0, 1, 2] / anySatisfy: true / findWitness: 0
[8, 6, 4] / anySatisfy: true / findWitness: 8

[実装](../../typescript/exercises/009-existential-quantifier/existential.ts) と [テスト](../../typescript/exercises/009-existential-quantifier/existential.test.ts) を編集する。

- `anySatisfy` は述語を満たす要素が一つ以上あれば `true`、なければ `false` を返す。空配列では `false` を返す。
- `findWitness` は述語を満たす最初の要素を返す。該当する要素がなければ `undefined` を返す。
- 両関数を `for...of` で実装する。`some` と `find` は使用禁止。
- 各関数について、用意された5ケースに期待値とアサーション（assertion）を記入する。

回答欄

- 2関数の返り値の違い： anySatisfy は boolean を返し、findWitness は number | undefined を返す
- 証人が `0` の場合の注意点： 証人が 0 の場合、js で if 判定をすると false になる。証人は 0 でも undefined と同一と扱わないこと。

## C. Lean の型を観察する（3分）

P : Nat -> Prop
P w : Prop
w : Nat
hw : P w
∃ n : Nat, P n : Prop
h : ∃ n : Nat, P n
Exists.intro w hw :  Exists P

[Lean 演習](../../lean/Exercises/L009ExistentialQuantifier.lean) を開き、`Observation` の各 `#check` を Infoview で確認する。述語・命題・値・証明項を区別し、構成子のような関数項はその役割も記録する。

| 式 | 実際に表示された型 | 分類・役割 |
| --- | --- | --- |
| `P` | | |
| `P w` | | |
| `w` | | |
| `hw` | | |
| `∃ n : Nat, P n` | | |
| `h` | | |
| `@Exists.intro` | | |
| `Exists.intro w hw` | | |

## D. Lean の3定理を証明する（5分）

同じ Lean ファイルの3つの `sorry` を証明で置き換える。使用する道具は `Exists.intro`、`exact`、`have`、`decide`、`obtain`、関数適用。各定理で使った道具と、操作前後のゴールを記録する。局所変数（値）と証明項は別々に型を書く。

| 定理 | 道具・操作 | 操作前のゴール | 操作後のゴール | 局所変数とその型 | 証明項とその型 |
| --- | --- | --- | --- | --- | --- |
| `existsFromPoint` | | | | | |
| `existsGreaterThanTen` | | | | | |
| `existsTransfer` | | | | | |

`existsTransfer` の追加記録

- `obtain` で得た証人の名前と型：
- `obtain` で得た証明項の名前と型：
- `hPQ` を証人にだけ適用した式と型：

## 実行コマンド

Dev Container のリポジトリルートから実行する。個別検証には第009回も含まれる。

```sh
source scripts/env.sh
node scripts/verify.mjs all --lesson 009-existential-quantifier
```

## 達成条件

- Aの4命題について意味・真偽と判断根拠を記録した。
- Bの2関数を指定どおりに実装し、期待値とアサーションを含む10テストが成功した。返り値の違いと `0` の扱いを記録した。
- Cの8式について実際の型と分類を記録した。
- Dの3定理を証明し、操作前後のゴール、局所変数と証明項の型、`obtain` と部分適用の結果を記録した。
- 個別検証で TypeScript の型検査とテスト、Lean のビルドと証明監査が成功した。
