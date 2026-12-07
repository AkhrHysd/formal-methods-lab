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
    exact h 3


theorem allTransfer
    (P Q : Nat → Prop)
    (hPQ : ∀ n : Nat, P n → Q n)
    (hP : ∀ n : Nat, P n) :
    ∀ n : Nat, Q n := by
  intro n
  have hp: P n := hP n
  have f : P n → Q n := hPQ n
  exact f hp


end Exercises.L008UniversalQuantifier
