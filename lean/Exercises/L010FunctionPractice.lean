namespace Exercises.L010FunctionPractice

section InputNotation

variable (P : Nat → Prop)

-- 演習 A: 5つの式を入力し、型を観察する。

#check Nat → Nat
#check ∀ n : Nat, P n
#check ∃ n : Nat, P n
#check ¬ P 3
#check P 3 ↔ P 4

end InputNotation

section FunctionApplication

variable (A B C : Type) (f : A → B → C) (a : A) (b : B)

-- 演習 B: 関数と適用後の項の型を観察する。
variable (A B C : Type)
variable (f : A → B → C)
variable (a : A)
variable (b : B)

#check f
#check f a
#check f a b
#check A → B → C

end FunctionApplication

-- 演習 C: intro と exact で証明する。
theorem keepRightTactic
    (A B : Prop) : A → B → B := by
  intro a
  intro b
  exact b

-- 演習 C: fun で証明項を書く。
theorem keepRightTerm
    (A B : Prop) : A → B → B :=
  fun _a => fun ba => ba

#print keepRightTactic
#print keepRightTerm

section DependentApplication

variable (P Q : Nat → Prop) (f : ∀ n : Nat, P n → Q n)
variable (n : Nat) (hp : P n)

-- 演習 D: 依存関数の適用前後と、述語・命題・証明項の型を観察する。
#check P
#check P n
#check hp
#check f
#check f n
#check f n hp

theorem practice
    (R S : Nat → Prop)
    (f : ∀ k : Nat, R k → S k) :
    ∀ k : Nat, R k → S k := by
  intro x
  intro hx
  exact f x hx

end DependentApplication

end Exercises.L010FunctionPractice
