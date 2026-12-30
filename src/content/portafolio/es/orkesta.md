---
titulo: Orkesta
empresa: Proyecto propio
rol: Fundador y desarrollador full-stack
periodo: 2026 – Presente
orden: 1
stack: [Python, FastAPI, PostgreSQL, React, TypeScript, Claude API, Docker]
resumen: ERP + CRM multi-tenant donde la IA arma módulos de negocio a partir de una petición en lenguaje natural.
---

## Problema
Un ERP o CRM tradicional trae módulos fijos. Cada negocio distinto exige personalizarlo a mano, o pagarle a alguien para que lo haga, y eso es caro.

## Qué hice
- **Backend** en Python con FastAPI, Pydantic v2, SQLAlchemy 2.0 y Alembic, con arquitectura hexagonal. Es multi-tenant: PostgreSQL con Row Level Security aísla los datos de cada empresa. Autenticación con OAuth (PKCE), refresh tokens rotativos y RBAC. Más de 180 tests.
- **Frontend** en React, TypeScript y Vite, organizado por features, con pruebas E2E en Playwright.
- **Design system propio**: monorepo con tokens, iconos y componentes para React y React Native, documentado en Storybook.
- **Generación con IA**: Claude Haiku produce el metamodelo de cada módulo con salida estructurada (JSON Schema). Un validador propio lo revisa y una cascada de costo reintenta con los errores del validador y, si hace falta, escala a Sonnet. Con caché de prompts.

## Resultado
En el spike de viabilidad, medido con un set de pruebas con holdout congelado y una rúbrica:

- **31 de 31** specs válidos al primer intento (100 % en el holdout).
- **US$0,0011 por spec**, 45 veces por debajo de la meta de US$0,05.
- Un modelo local (qwen3 con Ollama) logró el 87 % con la misma configuración.
