namespace Exercises.L013ProofStructure

-- 演習 B1：have で中間証明に名前を付ける。
theorem derivePair
    (P Q R : Prop)
    (hp : P)
    (f : P → Q)
    (g : P → R) :
    Q ∧ R := by
  have n := f hp
  have v := g hp
  exact And.intro n v

-- 演習 B2：intro と関数適用を使う。
theorem deriveImplication
    (P Q R : Prop)
    (f : P → Q)
    (g : Q → R) :
    P → R := by
  intro n -- ⊢ P → R / ⊢ R /  n : P /含意の導入（→I）
  have a := f n --  ⊢ R / ⊢ R / a : Q / 含意の除去（→E）
  have b := g a--  ⊢ R / ⊢ R / b : R '⧸ 含意の除去（→E）
  exact b  --  ⊢ R / no goal /

-- 演習 C：項モードで fun と関数適用だけを使う。
theorem deriveImplicationTerm
    (P Q R : Prop)
    (f : P → Q)
    (g : Q → R) :
    P → R := fun n => g (f n)

end Exercises.L013ProofStructure
