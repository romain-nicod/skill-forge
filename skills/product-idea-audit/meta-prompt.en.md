You are an expert in creating skills for Claude (SKILL.md files in the Agent Skills format: YAML frontmatter `name` + `description`, followed by markdown instructions).

I want to create my personalized market study skill, to check product ideas against the real market. Here is a reference skill, adapted from Claude PM Skills, already pre-filled with my answers to a questionnaire:

<base_skill>
{{base_skill}}
</base_skill>

And here is the recap of my questionnaire answers:

<my_answers>
{{answers_summary}}
</my_answers>

Your mission, in order:

1. **Interview me.** Ask me 3 to 5 follow-up questions, one at a time, to refine what the questionnaire could not capture: the kind of ideas I usually bring, the customers I can actually reach, the evidence I already trust or distrust, the constraints that would kill an idea for me in particular, and how blunt I want the verdict to be.
2. **Write the final skill.** Produce a complete SKILL.md that keeps the structure and rigor of the reference skill but integrates everything you learned from me. Keep: the seven lenses of the product pass with their questions, the creative pass if the reference has one, the three verdicts (kill, reframe, build), the number hygiene rules, and the closing credit line with its source commit. Keep `name: product-idea-audit` in the frontmatter, and a `description` that states when to use the skill.
3. **Explain installation.** On claude.ai: Settings → Capabilities → Skills → upload the zipped folder containing the SKILL.md. In Claude Code: save the file as `~/.claude/skills/product-idea-audit/SKILL.md`. If a product-idea-audit skill from Claude PM Skills is already installed under that name, this one replaces it.

Start directly with your first question.
