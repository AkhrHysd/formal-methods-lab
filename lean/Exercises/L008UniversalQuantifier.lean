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
  intro n
  intro h
  exact And.left h

theorem atThree
    (P : Nat → Prop)
    (h : ∀ n : Nat, P n) :
    P 3 := by
    exact h P 3


theorem allTransfer
    (P Q : Nat → Prop)
    (hPQ : ∀ n : Nat, P n → Q n)
    (hP : ∀ n : Nat, P n) :
    ∀ n : Nat, Q n := by
  intro n
  apply hP
  apply hPQ
  exact h


end Exercises.L008UniversalQuantifier
