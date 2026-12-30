import type { Lang } from '../i18n';

/** Fechas del contenido: YAML las lee como medianoche UTC, así que todo se formatea en UTC. */
export const claveDia = (d: Date) => d.toISOString().slice(0, 10);

export const fechaLarga = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
