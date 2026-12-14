# Repository Structure

Last updated: 2026-12-14

## Current approach

Keep the repository simple and documentation-first. Create folders and documents only when needed. Git is the source of truth for project decisions, requirements and their history.

## Initial structure

```text
matrikaHospital/
└── docs/
    └── engineering/
        ├── REPOSITORY_STRUCTURE.md
        ├── TECH_STACK.md
        └── decisions/
            └── ADR-001-testing-infrastructure.md
```

## Proposed future organization (not created yet)

```text
matrikaHospital/
├── README.md
├── AGENTS.md
├── docs/
│   ├── project/        # Context, scope and status
│   ├── requirements/   # PRD, functional and non-functional requirements
│   ├── engineering/    # Stack, architecture, development and deployment
│   │   └── decisions/  # Architecture decision records
│   ├── design/         # Branding, sitemap, UI/UX and design system
│   ├── planning/       # Roadmap, backlog and open questions
│   └── meetings/       # Stakeholder feedback and dated notes, if needed
├── assets/
│   ├── branding/
│   ├── photographs/
│   ├── content/
│   ├── references/
│   └── design-exports/
└── archive/            # Only if useful
```

This is a flexible proposal, not a requirement to create every folder or document. Consolidate documents rather than splitting them unnecessarily. Application source layout will be decided later.

## Documentation conventions

- Use Markdown and professional English.
- Use lowercase folder names and descriptive file names.
- Record significant engineering decisions as sequential ADRs (ADR-001, ADR-002, etc.), including context, decision, rationale, status and consequences.
- Distinguish Proposed, Accepted and Superseded decisions. Do not treat a suggestion as approved.
- Preserve Git history; supersede old decisions instead of silently rewriting their rationale.
- Keep original approved assets separate from optimized application assets.
- Do not commit secrets, patient records or unapproved identifiable photographs. Review permission and repository visibility before uploading hospital source material. The repository is currently public; no private source assets are included in this initial documentation.
- No empty folders, placeholder files, application code or framework setup at this stage.
