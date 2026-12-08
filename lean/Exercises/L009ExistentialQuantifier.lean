namespace Exercises.L009ExistentialQuantifier

section Observation
variable (P : Nat → Prop)
variable (w : Nat)
variable (hw : P w)
variable (h : ∃ n : Nat, P n)

#check P
#check P w
#check w
#check hw
#check (∃ n : Nat, P n)
#check h
#check @Exists.intro
#check Exists.intro w hw
end Observation

theorem existsFromPoint
    (P : Nat → Prop)
    (h : P 7) :
    ∃ n : Nat, P n := by
  sorry

theorem existsGreaterThanTen :
    ∃ n : Nat, n > 10 := by
  sorry

theorem existsTransfer
    (P Q : Nat → Prop)
    (hPQ : ∀ n : Nat, P n → Q n)
    (hP : ∃ n : Nat, P n) :
    ∃ n : Nat, Q n := by
  sorry

end Exercises.L009ExistentialQuantifier
