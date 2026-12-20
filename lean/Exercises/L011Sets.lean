namespace Exercises.L011Sets

abbrev NatSet := Nat → Prop

def member (n : Nat) (s : NatSet) : Prop :=
  s n

def subset (A B : NatSet) : Prop :=
  ∀ n : Nat, A n → B n

section Observation
variable (A B : NatSet) (n : Nat)
variable (ha : member n A) (h : subset A B)

-- TODO C: 型を予想してから、ここに観察コマンドを書く。
end Observation

theorem subsetRefl (A : NatSet) :
    subset A A := by
  sorry

theorem memberTransfer
    (A B : NatSet)
    (h : subset A B)
    (n : Nat)
    (ha : member n A) :
    member n B := by
  sorry

theorem subsetTrans
    (A B C : NatSet)
    (hab : subset A B)
    (hbc : subset B C) :
    subset A C := by
  sorry

end Exercises.L011Sets
