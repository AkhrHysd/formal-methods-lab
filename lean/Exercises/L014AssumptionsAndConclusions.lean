namespace Exercises.L014AssumptionsAndConclusions

theorem authorize
    (A B C : Prop)
    (ha : A)
    (hb : B)
    (policy : A ∧ B → C) :
    C := by
  sorry

theorem conditionalAuthorize
    (A B C : Prop)
    (policy : A ∧ B → C) :
    A → B → C := by
  sorry

theorem independentAssumption
    (P Q : Prop) :
    P → Q → P := by
  sorry

end Exercises.L014AssumptionsAndConclusions
