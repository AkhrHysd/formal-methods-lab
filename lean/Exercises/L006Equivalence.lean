namespace Exercises.L006Equivalence

#check @Iff.intro
#check @Iff.mp
#check @Iff.mpr

theorem buildEquivalence (P Q : Prop)
    (hpq : P → Q) (hqp : Q → P) : P ↔ Q := by
  sorry

theorem forward (P Q : Prop)
    (h : P ↔ Q) (hp : P) : Q := by
  sorry

theorem symmetry (P Q : Prop)
    (h : P ↔ Q) : Q ↔ P := by
  sorry

end Exercises.L006Equivalence
