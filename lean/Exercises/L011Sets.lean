namespace Exercises.L011Sets

abbrev NatSet := Nat → Prop

def member (n : Nat) (s : NatSet) : Prop :=
  s n

def subset (A B : NatSet) : Prop :=
  ∀ n : Nat, A n → B n


section Observation

variable (A B : NatSet)
variable (n : Nat)
variable (ha : member n A)
variable (h : subset A B)

-- ここに #check を追加する
#check A
#check A n
#check member n A
#check ha
#check subset A B
#check h
#check h n
#check h n ha

end Observation

theorem subsetRefl (A : NatSet) :
    subset A A := by
  intro a
  intro b
  exact b

theorem memberTransfer
    (A B : NatSet)
    (h : subset A B)
    (n : Nat)
    (ha : member n A) :
    member n B := by
  exact h n ha


theorem subsetTrans
    (A B C : NatSet)
    (hab : subset A B)
    (hbc : subset B C) :
    subset A C := by
    intro n
    intro ha
    exact hbc n (hab n ha)

theorem transfer
    (P Q R : Nat → Prop)
    (f : ∀ k : Nat, P k → Q k)
    (g : ∀ k : Nat, Q k → R k) :
    ∀ n : Nat, P n → R n := by
  -- ここを完成させる
  intro n -- ⊢ P n → R n
  intro hn -- ⊢ R n
  exact g n ( f n hn) -- No goals


end Exercises.L011Sets
