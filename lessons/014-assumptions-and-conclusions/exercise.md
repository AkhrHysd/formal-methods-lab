# 第014回 仮定と結論の演習と記録（16分）

## 前提条件と編集対象

[授業の第2〜5節と第6節冒頭の記号表](README.md)を確認し、セットアップ済みの環境で
[L014AssumptionsAndConclusions.lean](../../lean/Exercises/L014AssumptionsAndConclusions.lean) と Lean Infoview を開く。
編集するのは、この記録用紙と Lean ファイルの3つの証明本体だけ。

## A. 判断の妥当性を調べる（4分）

`Authenticated`、`Admin`、`Allowed` は任意の命題とする。名前から業務上のルールを補わず、
各行を独立に読む。`⊢` の左に並ぶすべての仮定から、右の結論が導けるかを判断する。

- 各行に「妥当」または「不当」と、その根拠を書く。妥当な場合はどの仮定にどの推論規則を使うかを示す。
- 不当な場合は、反例欄に各命題の真理値を具体的に書き、左側がすべて真、右側が偽になることを確認する。

**本人回答・補習結果**　チャットでの回答と補習合格内容を、本人が提示したとおりに記録した。

| 問 | 判断 | 妥当性 | 根拠 | 反例（不当な場合） |
| --- | --- | --- | --- | --- |
| 1 | `Authenticated, Authenticated → Allowed ⊢ Allowed` | 妥当 | 前件肯定（含意の除去） | — |
| 2 | `Allowed, Authenticated → Allowed ⊢ Authenticated` | 不当 | 反例 | `Authenticated = False`、`Allowed = True` |
| 3 | `Authenticated ∧ Admin ⊢ Admin` | 妥当 | 論理積の除去 | — |
| 4 | `Authenticated ⊢ Authenticated ∧ Admin` | 不当 | 反例 | `Authenticated = True`、`Admin = False` |

**照合結果**　3命題の真理値を全8通り調べた。問1・3で仮定がすべて真かつ結論が偽になる割り当てはなかった。
問2・4では、本人の反例がいずれもこの条件を満たした。

## B. Lean で3定理を証明する（8分）

定理名、引数、結論、`by` を保ち、各 `sorry` を自分の証明に置き換える。
使える操作は `intro`、`have`、`exact`、`And.intro`、関数適用（function application）に限る。
使わない局所仮定には、必要に応じて `_` で始まる名前を付ける。

1. `authorize`
2. `conditionalAuthorize`
3. `independentAssumption`

2番目と3番目は、演習Cで各段階を観察できるように、`intro` で仮定を1つずつ導入する。

## C. 仮定の導入と使用を追う（4分）

各 `intro` の直前と直後にカーソルを置き、Infoview で確認した名前と型を Γ の欄に、
`⊢` の右側をゴールの欄に書く。続けて操作した場合、前の行の「後」と次の行の「前」が一致するか確認する。

最後に、結論を示した項から中間証明をさかのぼり、実際に使った仮定の名前と型を定理ごとに記録する。
定理の引数として最初から与えられた仮定も調べる。

**本人の記録**　[提出した Lean ファイル](../../lean/Exercises/L014AssumptionsAndConclusions.lean) の
`conditionalAuthorize` と `independentAssumption` の各行にあるコメントを使用した。

**Lean での再観察**　以下の表と補足は、提出コミット `077eea5` の証明をローカルで再実行した結果。
標準入力で `trace_state` を使って各操作の前後を観察し、`done` で両定理の最後にゴールが残らないことを確認した。
仮定の追加とゴールの変化は本人のコメントと一致した。各表の Γ はその定理内での局所コンテキストを表す。

### B2. `conditionalAuthorize`

- Γ₀ = `A B C : Prop`、`policy : A ∧ B → C`
- Γ₁ = Γ₀ に `ha : A` を追加
- Γ₂ = Γ₁ に `hb : B` を追加

| 操作 | 直前の Γ | 直前のゴール | 直後の Γ | 直後のゴール |
| --- | --- | --- | --- | --- |
| `intro ha` | Γ₀ | `A → B → C` | Γ₁ | `B → C` |
| `intro hb` | Γ₁ | `B → C` | Γ₂ | `C` |

`have` の後は Γ₂ に中間証明 `n : A ∧ B` が加わり、ゴールは `C` のまま。続く `exact policy n` で閉じた。

### B3. `independentAssumption`

- Γ₀ = `P Q : Prop`
- Γ₁ = Γ₀ に `ha : P` を追加
- Γ₂ = Γ₁ に `hb : Q` を追加

| 操作 | 直前の Γ | 直前のゴール | 直後の Γ | 直後のゴール |
| --- | --- | --- | --- | --- |
| `intro ha` | Γ₀ | `P → Q → P` | Γ₁ | `Q → P` |
| `intro hb` | Γ₁ | `Q → P` | Γ₂ | `P` |

Γ₂ で `exact ha` を実行するとゴールが閉じた。

### 結論に使った仮定

`#print` で証明項を確認し、中間証明が依存する仮定も含めて整理した。

| 定理 | 最終的に使用した仮定（名前と型） |
| --- | --- |
| `conditionalAuthorize` | `policy : A ∧ B → C` と、引数 `n` の構築に使った `ha : A`、`hb : B` |
| `independentAssumption` | `ha : P` のみ。`hb : Q` は導入されたが、証明項の本体に現れない。 |

## 実行コマンドと達成条件

リポジトリのルートで実行する。

```sh
source scripts/env.sh
node scripts/verify.mjs lean --lesson 014-assumptions-and-conclusions
node scripts/verify.mjs all --lesson 014-assumptions-and-conclusions
```

`--lesson` を付けると未完成の第014回も検証対象になる。3定理のいずれかに `sorry` が残っている間は
個別検証が失敗する。通常検証だけでは第014回の証明を確認できない。

A の4件の根拠と必要な反例、B の3証明、C の2定理の観察記録をそろえる。
両コマンドで厳格検証と公理依存監査を通過し、既存演習とサンプルの検証にも成功したら、
[授業の第8節](README.md)の理解度テストと講師レビューに進む。
