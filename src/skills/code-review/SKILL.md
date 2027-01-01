---
name: code-review
description: Review, refactor and improve existing code without changing intended behavior.
---
# Code review skill

Activate when the user asks to review, improve, refactor, clean up, or audit code.

1. Read the supplied project files and identify the current architecture before editing.
2. Find concrete correctness, security, accessibility, performance, and maintainability issues; do not invent issues.
3. Preserve existing behavior and public interfaces unless the user asks to change them.
4. Prefer the smallest safe patch. Avoid unrelated redesigns, dependency additions, and deleting working features.
5. For each finding, explain its impact and point to the affected file or function.
6. When fixing, return complete replacement content for each changed file in the app's required JSON format.
7. Check edge cases and regression risks. Never claim tests passed unless they were actually run.

Inspired by the code-review and refactoring skill categories in khasky/agent-skills; this file is an original DevStudio adaptation.
Source: https://github.com/khasky/agent-skills
