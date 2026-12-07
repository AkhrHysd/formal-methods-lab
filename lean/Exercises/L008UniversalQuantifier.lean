namespace Exercises.L008UniversalQuantifier

section
variable (P : Nat → Prop) (hAll : ∀ n : Nat, P n)

#check P
#check (∀ n : Nat, P n)
#check hAll
#check hAll 5
end

theorem allKeepLeft
    (P Q : Nat → Prop) :
    ∀ n : Nat, P n ∧ Q n → P n := by
  sorry

theorem atThree
    (P : Nat → Prop)
    (h : ∀ n : Nat, P n) :
    P 3 := by
  sorry

theorem allTransfer
    (P Q : Nat → Prop)
    (hPQ : ∀ n : Nat, P n → Q n)
    (hP : ∀ n : Nat, P n) :
    ∀ n : Nat, Q n := by
  sorry

end Exercises.L008UniversalQuantifier
