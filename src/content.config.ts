import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      fecha: z.coerce.date(),
      resumen: z.string(),
      etiquetas: z.array(z.string()).default([]),
      portada: image().optional(),
    }),
});

const portafolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portafolio' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      empresa: z.string(),
      rol: z.string(),
      periodo: z.string(),
      orden: z.number().default(0),
      stack: z.array(z.string()).default([]),
      resumen: z.string(),
      enlace: z.url().optional(),
      imagenes: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      /** true cuando las imágenes no se pueden mostrar por confidencialidad. */
      confidencial: z.boolean().default(false),
    }),
});

export const collections = { blog, portafolio };
