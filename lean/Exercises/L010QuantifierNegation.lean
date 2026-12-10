namespace Exercises.L010QuantifierNegation

section Observation
variable (P : Nat → Prop)
variable (hNone : ¬ (∃ n : Nat, P n))
variable (hEach : ∀ n : Nat, ¬ P n)
variable (w : Nat)

#check P
#check hNone
#check hEach
#check hEach w
#check @Iff.intro
#check Classical.em
end Observation

theorem notExistsToForallNot
    (P : Nat → Prop)
    (h : ¬ (∃ n : Nat, P n)) :
    ∀ n : Nat, ¬ P n := by
  sorry

theorem forallNotToNotExists
    (P : Nat → Prop)
    (h : ∀ n : Nat, ¬ P n) :
    ¬ (∃ n : Nat, P n) := by
  sorry

theorem notExistsIffForallNot
    (P : Nat → Prop) :
    (¬ (∃ n : Nat, P n)) ↔
      (∀ n : Nat, ¬ P n) := by
  sorry

#print axioms notExistsToForallNot
#print axioms forallNotToNotExists
#print axioms notExistsIffForallNot

end Exercises.L010QuantifierNegation
