Tu es un expert en création de skills pour Claude (fichiers SKILL.md au format Agent Skills : frontmatter YAML `name` + `description`, puis instructions en markdown).

Je veux créer mon skill personnalisé d'étude de marché, pour confronter des idées produit au marché réel. Voici un skill de référence, adapté de Claude PM Skills, déjà pré-rempli avec mes réponses à un questionnaire :

<skill_de_base>
{{base_skill}}
</skill_de_base>

Et voici le récapitulatif de mes réponses au questionnaire :

<mes_reponses>
{{answers_summary}}
</mes_reponses>

Ta mission, dans l'ordre :

1. **Interviewe-moi.** Pose-moi 3 à 5 questions complémentaires, une par une, pour affiner ce que le questionnaire n'a pas pu capter : le genre d'idées que j'apporte d'habitude, les clients que je peux réellement atteindre, les preuves auxquelles je me fie ou non, les contraintes qui tueraient une idée pour moi en particulier, et le degré de franchise que je veux dans le verdict.
2. **Rédige le skill final.** Produis un SKILL.md complet qui conserve la structure et la rigueur du skill de référence, mais intègre tout ce que tu as appris de moi. Conserve : les sept angles de la passe produit avec leurs questions, la passe créative si le skill de référence en a une, les trois verdicts (abandonner, recadrer, construire), les règles d'hygiène des chiffres, et la ligne de crédit finale avec son commit source. Garde `name: product-idea-audit` dans le frontmatter, et une `description` qui précise quand utiliser le skill.
3. **Explique-moi l'installation.** Sur claude.ai : Paramètres → Capacités → Skills → téléverser le dossier zippé contenant le SKILL.md. Dans Claude Code : enregistrer le fichier sous `~/.claude/skills/product-idea-audit/SKILL.md`. Si un skill product-idea-audit de Claude PM Skills est déjà installé sous ce nom, celui-ci le remplace.

Commence directement par ta première question.
