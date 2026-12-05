namespace Exercises.L006Equivalence

#check @Iff.intro
#check @Iff.mp
#check @Iff.mpr

theorem buildEquivalence (P Q : Prop)
    (hpq : P → Q) (hqp : Q → P) : P ↔ Q :=
  Iff.intro hpq hqp

theorem forward (P Q : Prop)
    (h : P ↔ Q) (hp : P) : Q :=
  Iff.mp h hp

theorem symmetry (P Q : Prop)
    (h : P ↔ Q) : Q ↔ P :=

end Exercises.L006Equivalence
