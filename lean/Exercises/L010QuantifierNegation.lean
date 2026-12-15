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
    intro n
    intro hp
    have he : ∃ k : Nat, P k := Exists.intro n hp
    exact h he


theorem forallNotToNotExists
    (P : Nat → Prop)
    (h : ∀ n : Nat, ¬ P n) :
    ¬ (∃ n : Nat, P n) := by
  intro he
  obtain ⟨w, hw⟩ := he
  have f : P w → False := h w
  exact f hw

theorem notExistsIffForallNot
    (P : Nat → Prop) :
    (¬ (∃ n : Nat, P n)) ↔
      (∀ n : Nat, ¬ P n) := by
  exact Iff.intro (notExistsToForallNot P) (forallNotToNotExists P)



#print axioms notExistsToForallNot
#print axioms forallNotToNotExists
#print axioms notExistsIffForallNot

end Exercises.L010QuantifierNegation
