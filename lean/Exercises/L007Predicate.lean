namespace Exercises.L007Predicate

def IsAdult (age : Nat) : Prop := by
 exact age >= 18

def CanAfford (balance price : Nat) : Prop := by
    exact balance >= price

#check IsAdult
#check IsAdult 18
#check CanAfford
#check CanAfford 100
#check CanAfford 100 50

theorem adultAt18 : IsAdult 18 := by
  unfold IsAdult
  decide

theorem minorAt17 : ¬ IsAdult 17 := by
 unfold IsAdult
 decide

theorem affordExact : CanAfford 100 100 := by
  unfold CanAfford
  decide

theorem affordPartial (balance price : Nat) (h : CanAfford balance price) :
    CanAfford balance price := by
    exact h

#check (5 > 0)
#check true
#check decide (5 > 0)

theorem exampleProof : 5 > 0 := by
  decide

#check exampleProof

end Exercises.L007Predicate
