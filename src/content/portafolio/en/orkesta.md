---
titulo: Orkesta
empresa: Personal project
rol: Founder and full-stack developer
periodo: 2026 – Present
orden: 1
stack: [Python, FastAPI, PostgreSQL, React, TypeScript, Claude API, Docker]
resumen: Multi-tenant ERP + CRM where AI assembles business modules from a natural-language request.
---

## Problem
A traditional ERP or CRM ships fixed modules. Every different business has to customize it by hand, or pay someone to do it, and that is expensive.

## What I did
- **Backend** in Python with FastAPI, Pydantic v2, SQLAlchemy 2.0 and Alembic, using hexagonal architecture. It is multi-tenant: PostgreSQL Row Level Security isolates each company's data. Authentication with OAuth (PKCE), rotating refresh tokens and RBAC. 180+ tests.
- **Frontend** in feature-first React, TypeScript and Vite, with end-to-end tests in Playwright.
- **Own design system**: monorepo with tokens, icons and components for React and React Native, documented in Storybook.
- **AI generation**: Claude Haiku produces each module's metamodel with structured outputs (JSON Schema). A custom validator checks it, and a cost cascade retries with the validator's errors and, if needed, escalates to Sonnet. With prompt caching.

## Result
In the feasibility spike, measured with a test set that has a frozen holdout and a rubric:

- **31 of 31** specs valid on the first try (100% on the holdout).
- **US$0.0011 per spec**, 45× below the US$0.05 target.
- A local model (qwen3 on Ollama) reached 87% with the same setup.
