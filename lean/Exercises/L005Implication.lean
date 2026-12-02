namespace Exercises.L005Implication

theorem identity (P : Prop) : P → P := by
  sorry

theorem applyImplication (P Q : Prop)
    (h : P → Q) (hp : P) : Q := by
  sorry

theorem compose (P Q R : Prop)
    (hpq : P → Q) (hqr : Q → R) : P → R := by
  sorry

end Exercises.L005Implication
