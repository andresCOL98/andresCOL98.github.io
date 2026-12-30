# andrescol98.github.io

Sitio personal de Andres Cortes: perfil (CV), portafolio y blog con calendario, en español e inglés.
Es estático, está hecho con [Astro](https://astro.build) y se publica gratis en GitHub Pages.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm install` | Instala dependencias |
| `pnpm dev` | Servidor local en `http://localhost:4321` |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm preview` | Sirve `dist/` para revisarlo antes de publicar |

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| CV (los dos idiomas) | `src/data/cv.ts` |
| Proyectos del portafolio | `src/content/portafolio/es/*.md` y `src/content/portafolio/en/*.md` (mismo nombre de archivo en los dos idiomas) |
| Imágenes del portafolio | `src/content/portafolio/img/` |
| Proyecto sin imágenes por confidencialidad | Poner `confidencial: true` en el frontmatter: muestra un aviso NDA en lugar de la galería |
| Posts del blog | `src/content/blog/es/*.md` y `src/content/blog/en/*.md` |
| Imágenes del blog | `src/content/blog/img/` |
| Textos de la interfaz | `src/i18n.ts` |

Un post o proyecto puede existir solo en un idioma. Si existe en ambos con el **mismo nombre de archivo**, el selector de idioma enlaza uno con el otro.

### Formato de un post

```markdown
---
titulo: Título del post
fecha: 2027-01-10
resumen: Una frase para la lista y para buscadores.
etiquetas: [fase 5, reintentos]
---

Contenido en Markdown, con bloques de código e imágenes: ![texto alternativo](../img/archivo.png)
```

El calendario del blog marca automáticamente el día de `fecha`.

## Publicar

1. Crear en GitHub el repo **público** `andresCOL98.github.io`.
2. En el repo: Settings → Pages → Source: **GitHub Actions**.
3. `git push` a `main`: el workflow `.github/workflows/deploy.yml` compila y publica en https://andrescol98.github.io

## Antes de publicar contenido

- Sin teléfono ni dirección personal.
- Capturas de apps de empresas: revisar acuerdos de confidencialidad y ocultar datos de clientes y nombres internos.
- Los borradores del blog no van en este repo (es público): viven en `~/Documents/educacion/ai-engineer/blog/borradores/`.
