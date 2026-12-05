# 第006回の演習

第005回の含意（implication）と `implies` を復習し、リポジトリのツールをセットアップしておく。実践は合計16分。

## 演習A（3分） 真理値表

両方向の含意と同値（logical equivalence）の真理値を各行に記入する。

| P | Q | P → Q | Q → P | P ↔ Q |
| --- | --- | --- | --- | --- |
| `false` | `false` | true | true | true |
| `false` | `true` | true | false | false |
| `true` | `false` | false | true | false |
| `true` | `true` | true | true | true |

PでなければQではない　ので真理値は真となる

## 演習B（5分） TypeScript

1. [実装ファイル](../../typescript/exercises/006-equivalence/equivalence.ts)の `equivalent` を、第005回の [`implies`](../../typescript/exercises/005-implication/implication.ts) を使って実装する。
2. 論理積と論理和の分配法則（distributive law）で `canAccessV1` の条件式を書き換え、全入力で同じ判定を返す `canAccessV2` を実装する。
3. [テストファイル](../../typescript/exercises/006-equivalence/equivalence.test.ts)の同値の4行に、演習Aを参照して期待値を記入する。テスト本体の例外をアサーションで置き換える。アクセス条件のテストでは、全8行について `canAccessV1` の戻り値を期待値として `canAccessV2` と比較する。

## 演習C（2分） Lean の型と役割

[Lean ファイル](../../lean/Exercises/L006Equivalence.lean)の `#check` を InfoView で確認する。表示された型と、何を受け取って何を得られるかを記録する。

| コマンド | 表示された型 | 役割 |
| --- | --- | --- |
| `#check @Iff.intro` | ∀ {a b : Prop}, (a → b) → (b → a) → (a ↔ b) | 双方向の含意から同値の証明を構築 | 
| `#check @Iff.mp` | ∀ {a b : Prop}, (a ↔ b) → a → b
 | 同値から順方向の含意を取り出す |
| `#check @Iff.mpr` | ∀ {a b : Prop}, (a ↔ b) → b → a | 同値から逆方向の含意を取り出す |

## 演習D（6分） Lean の証明

[Lean ファイル](../../lean/Exercises/L006Equivalence.lean)の `buildEquivalence`、`forward`、`symmetry` の `sorry` を証明で置き換える。

利用できる道具は `Iff.intro`、`Iff.mp`、`Iff.mpr`、`exact`、`apply`。同値に関する道具は演習Cで観察した型を参照する。`exact` はゴールの型に合う項を渡す。`apply` は結論がゴールに合う項を使い、その適用に必要な未解決の前提をゴールにする。

## 実行手順と達成条件

セットアップ済みのリポジトリルートから実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs metadata
node scripts/verify.mjs all --lesson 006-equivalence
```

A の全4行を埋め、B では同値の4ケースとアクセス条件の8ケースをアサーションで検査する。C の型と役割を記録し、D の3定理を独自公理なしで証明する。配布時点の個別検証は未完成箇所で失敗する。演習の記入と実装を終えたら、その個別検証が成功することを確認する。
