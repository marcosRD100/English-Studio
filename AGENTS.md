# English Studio — development workflow
Use the imported ECC test-driven development skill at .opencode/skills/tdd-workflow/SKILL.md when changing features or fixing bugs. Source: https://github.com/affaan-m/ECC/tree/main/skills/tdd-workflow (MIT; license included alongside the skill).
1. Identify the expected behavior and add a focused failing test.
2. Make the smallest change that passes the test.
3. Run the relevant tests and build; report actual results and limitations.
4. Review changes for regressions, accessibility and mobile compatibility.
5. Do not commit secrets or claim untested features work. Ask before destructive actions.
This is a development instruction for compatible coding agents, not a feature that runs in the learner's browser. It does not provide AI credits or require a Claude subscription.

## Project skill
Read .agents/skills/english-studio-dev/SKILL.md for the project-specific development cycle.
The ECC skill and this project skill are development instructions, not an AI model running in the app. Use the existing GitHub Actions checks for npm test and npm run build; inspect their actual results after each change.
