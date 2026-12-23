namespace Exercises.L012SetOperations

abbrev NatSet := Nat → Prop

def subset (A B : NatSet) : Prop :=
  ∀ n : Nat, A n → B n

def union (A B : NatSet) : NatSet :=
  sorry

def intersection (A B : NatSet) : NatSet :=
  sorry

def difference (A B : NatSet) : NatSet :=
  sorry

def complement (A : NatSet) : NatSet :=
  sorry

section Observation

variable (A B : NatSet) (n : Nat)

-- 演習C: union、union A、union A B、union A B n の
-- #check をここに追加し、観察した型を exercise.md に記録する。

end Observation

theorem intersectionSubsetLeft (A B : NatSet) :
    subset (intersection A B) A := by
  sorry

theorem subsetUnionLeft (A B : NatSet) :
    subset A (union A B) := by
  sorry

theorem differenceSubsetLeft (A B : NatSet) :
    subset (difference A B) A := by
  sorry

end Exercises.L012SetOperations
