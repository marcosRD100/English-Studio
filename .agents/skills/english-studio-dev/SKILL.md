---
name: english-studio-dev
description: Develop and verify English Studio features using an ECC-inspired plan, test, review and repair cycle.
---

# English Studio development workflow

Use this skill when changing the English Studio repository. This is a project-specific workflow inspired by ECC, not the full ECC runtime.

1. Inspect the relevant source and existing tests. Identify the user-facing problem and acceptance criteria.
2. Plan the smallest change. Preserve mobile layout, accessibility, local data and existing learning features.
3. For bugs, add a regression test that reproduces the problem before fixing it. For features, add tests for normal and edge cases.
4. Implement the change in small steps. Avoid new dependencies unless necessary. Never commit API keys or personal data.
5. Run npm test and npm run build. Fix failures and rerun. Report actual results, including anything not tested.
6. Review the diff for security, regressions, microphone permissions, privacy and mobile compatibility.
7. For voice features, distinguish transcription matching from pronunciation assessment; verify browser support and permission handling.
8. Summarize changed files, test results and remaining device checks. Never claim a browser or device test was performed without evidence.

## Project commands

- npm install
- npm test
- npm run build

## External tools

ECC: https://github.com/affaan-m/ECC
Use the official installation instructions for your chosen coding agent. This skill can be read by an agent that supports project skills or supplied as context manually. It does not install ECC, run an AI agent, or grant access to accounts.
