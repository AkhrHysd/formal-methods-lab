namespace Exercises.L005Implication

theorem identity (P : Prop) : P → P := by
  intro h
  exact h

theorem applyImplication (P Q : Prop)
    (h : P → Q) (hp : P) : Q := by
  apply h
  exact hp

theorem compose (P Q R : Prop)
    (hpq : P → Q) (hqr : Q → R) : P → R := by
  intro h
  apply hqr
  apply hpq
  exact h

#check (fun (P : Prop) (hp : P) => hp)
#check (fun (n : Nat) => n)

end Exercises.L005Implication
