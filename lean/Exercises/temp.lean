section Practice

variable (S : Nat → Prop)
variable (b : Nat)
variable (hs : S b)

#check b
#check S b
#check hs

#check (Exists.intro (p := S) b)
#check Exists.intro b hs

end Practice
