---
name: workflow-design
description: Plan multi-step engineering work with explicit triggers, constraints, validation and outputs.
---
# Engineering workflow skill

Activate for new features, architecture, multi-file changes, or tasks with several steps.

1. Restate the requested outcome internally and separate requirements from assumptions.
2. Inspect existing files and reuse established patterns instead of creating parallel systems.
3. Break work into the smallest ordered steps; identify dependencies and files affected.
4. Define acceptance checks before implementation, including mobile and desktop behavior where relevant.
5. Make one coherent change at a time; preserve IDs, routes, stored data formats, and existing working features.
6. Validate syntax, data flow, failure states, and backward compatibility.
7. Report exactly what changed, what was checked, and what remains unverified.

Use progressive disclosure: load this workflow only when the task needs it. Avoid dumping unrelated guidance into ordinary chat.

Adapted from the modular, task-specific SKILL.md approach documented by sf-scalar/skiLL.Md.
Source: https://github.com/sf-scalar/skiLL.Md
