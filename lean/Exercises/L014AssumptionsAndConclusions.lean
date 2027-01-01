namespace Exercises.L014AssumptionsAndConclusions

theorem authorize
    (A B C : Prop)
    (ha : A)
    (hb : B)
    (policy : A ∧ B → C) :
    C := by
  have n := And.intro ha hb
  exact policy n

theorem conditionalAuthorize
    (A B C : Prop)
    (policy : A ∧ B → C) :
    A → B → C := by
  intro ha -- B → C / ha: A / 仮定の導入
  intro hb -- C / hb : B / 仮定の導入
  have n := And.intro ha hb -- C / n: A ∧ B / 論理積の導入
  exact policy n -- no goals /  含意の除去

theorem independentAssumption
    (P Q : Prop) :
    P → Q → P := by
  intro ha -- ⊢ P → Q → P / ⊢ Q → P / ha: P / 仮定の導入
  intro hb -- ⊢ Q → P / P / hb: Q / 仮定の導入
  exact ha -- no goals /

end Exercises.L014AssumptionsAndConclusions
