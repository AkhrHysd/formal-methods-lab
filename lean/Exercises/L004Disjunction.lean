namespace Exercises.L004Disjunction

theorem fromLeft (P Q : Prop) (hp : P) : P ∨ Q :=by
  exact Or.inl hp

theorem fromRight (P Q : Prop) (hq : Q) : P ∨ Q :=by
  exact Or.inr hq

theorem collapse (P : Prop) (h : P ∨ P) : P := by
  exact h.elim id id

end Exercises.L004Disjunction
