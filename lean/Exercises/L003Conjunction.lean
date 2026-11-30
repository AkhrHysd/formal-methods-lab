namespace Exercises.L003Conjunction

#check (true && false)

#check ((2 = 2) ∧ (7 = 7))

#eval (true && false)

#eval (decide ((2 = 2) ∧ (7 = 7)))

theorem twoFacts : (2 = 2) ∧ (7 = 7) := by
  decide

theorem combine (P Q : Prop) (hp : P) (hq : Q) : P ∧ Q := by
  exact And.intro hp hq

theorem extractRight (P Q : Prop) (h : P ∧ Q) : Q := by
  exact And.right h

theorem extractRightA (P Q : Prop) (h : P ∧ Q) : Q :=
  And.right h

end Exercises.L003Conjunction
