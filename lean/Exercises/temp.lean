section Practice

variable (S : Nat → Prop)
variable (f : ∀ k : Nat, ¬ S k)
variable (b : Nat)
variable (hb : S b)

#check (¬ S b)
#check (S b → False)
#check f b
#check (show S b → False from f b)
#check f b hb

end Practice
