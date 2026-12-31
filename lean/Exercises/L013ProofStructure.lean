namespace Exercises.L013ProofStructure

-- 演習 B1：have で中間証明に名前を付ける。
theorem derivePair
    (P Q R : Prop)
    (hp : P)
    (f : P → Q)
    (g : P → R) :
    Q ∧ R := by
  sorry

-- 演習 B2：intro と関数適用を使う。
theorem deriveImplication
    (P Q R : Prop)
    (f : P → Q)
    (g : Q → R) :
    P → R := by
  sorry

-- 演習 C：項モードで fun と関数適用だけを使う。
theorem deriveImplicationTerm
    (P Q R : Prop)
    (f : P → Q)
    (g : Q → R) :
    P → R := sorry

end Exercises.L013ProofStructure
