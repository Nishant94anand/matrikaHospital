# Matrika engineering instructions

## Implementation preference (all phases)

**Keep implementations simple. Fulfill every accepted requirement, but do not overengineer.**

- Start with the existing architecture and the smallest maintainable change that solves the actual problem.
- Prefer conventional framework capabilities, native platform features and reusable modules over extra libraries, layers, services or speculative abstractions.
- Keep content and configuration separate from UI; preserve the shared provider boundary. Do not hardcode repeated institutional content in components.
- Reuse existing components, design tokens and data contracts; keep responsibilities clear. Introduce new patterns only where requirements justify them.
- Maintain security, privacy, validation, accessibility, responsive behavior, reliability and performance. Simplicity must not compromise mandatory requirements or testing.
- Keep changes focused; follow approved branch and phase boundaries, verify changes, and report untested behavior or known limitations honestly.

## Phase boundaries

Phase 1 remains governed by the existing accepted ADRs. For Phase 2, use a Node.js-based backend, JSON/NoSQL-style documents for editorial content and SQL for dynamic operational/transactional data. Do not introduce an independent NoSQL database merely to store JSON. Exact technologies beyond these decisions require separate approval.

See [technology stack](docs/engineering/TECH_STACK.md), [ADR-011](docs/engineering/decisions/ADR-011-phase-2-backend-and-data-architecture.md) and [non-functional requirements](docs/engineering/NON_FUNCTIONAL_REQUIREMENTS.md).
