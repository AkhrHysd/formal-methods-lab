namespace Exercises.L012SetOperations

abbrev NatSet := Nat → Prop

def subset (A B : NatSet) : Prop :=
  ∀ n : Nat, A n → B n

def union (A B : NatSet) : NatSet :=
  fun n => A n ∨ B n

def intersection (A B : NatSet) : NatSet :=
  fun n => A n ∧ B n

def difference (A B : NatSet) : NatSet :=
  fun n => A n ∧ ¬B n

def complement (A : NatSet) : NatSet :=
  fun n => ¬A n

section Observation

variable (A B : NatSet) (n : Nat)

#check union
#check union A
#check union A B
#check union A B n

end Observation

theorem intersectionSubsetLeft (A B : NatSet) :
    subset (intersection A B) A := by
  intro n -- n: Nat ゴールは intersection A B n → A n
  intro h -- h: intersection A B n ゴールは A n
  exact h.left -- ゴールはNo goals

theorem subsetUnionLeft (A B : NatSet) :
    subset A (union A B) := by
  intro n -- n: Nat ゴールは　A n → union A B n
  intro h -- h: A n ⊢ union A B n
  exact Or.inl h -- No goals

theorem differenceSubsetLeft (A B : NatSet) :
    subset (difference A B) A := by
  intro n -- n: Nat ⊢ diffence A B n → A n
  intro h -- h: differnce A B n ⊢ A n
  exact h.left -- ゴールはNo goals


theorem intersectionSubsetUnion
    (A B : NatSet) :
    subset (intersection A B) (union A B) := by
  intro n -- Nat / intersection A B n → union A B n
  intro h -- intersection A B n / union A B n
  exact Or.inl (And.left h) -- no goals

end Exercises.L012SetOperations
