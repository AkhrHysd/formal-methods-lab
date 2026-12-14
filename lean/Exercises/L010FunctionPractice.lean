namespace Exercises.L010FunctionPractice

section InputNotation

variable (P : Nat → Prop)

-- 演習 A: 5つの式を入力し、型を観察する。

end InputNotation

section FunctionApplication

variable (A B C : Type) (f : A → B → C) (a : A) (b : B)

-- 演習 B: 関数と適用後の項の型を観察する。

end FunctionApplication

-- 演習 C: intro と exact で証明する。
theorem keepRightTactic
    (A B : Prop) : A → B → B := by
  sorry

-- 演習 C: fun で証明項を書く。
theorem keepRightTerm
    (A B : Prop) : A → B → B :=
  sorry

section DependentApplication

variable (P Q : Nat → Prop) (f : ∀ n : Nat, P n → Q n)
variable (n : Nat) (hp : P n)

-- 演習 D: 依存関数の適用前後と、述語・命題・証明項の型を観察する。

end DependentApplication

end Exercises.L010FunctionPractice
