namespace Exercises.L007Predicate

def IsAdult (age : Nat) : Prop := sorry

def CanAfford (balance price : Nat) : Prop := sorry

#check IsAdult
#check IsAdult 18
#check CanAfford
#check CanAfford 100
#check CanAfford 100 50

theorem adultAt18 : IsAdult 18 := by sorry

theorem minorAt17 : ¬ IsAdult 17 := by sorry

theorem affordExact : CanAfford 100 100 := by sorry

theorem affordPartial (balance price : Nat) (h : CanAfford balance price) :
    CanAfford balance price := by sorry

end Exercises.L007Predicate
