export const idiomas = ['es', 'en'] as const;
export type Lang = (typeof idiomas)[number];

export const pathsIdioma = () => idiomas.map((lang) => ({ params: { lang } }));

/** El otro idioma, para el selector. */
export const otro = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

/** Quita el prefijo de idioma del id de una entrada ("es/hola-mundo" → "hola-mundo"). */
export const slugDe = (id: string) => id.split('/').slice(1).join('/');

export const t = {
  es: {
    nombreIdioma: 'Español',
    cambiar: 'English',
    nav: { inicio: 'Inicio', cv: 'Perfil', portafolio: 'Portafolio', blog: 'Blog' },
    inicio: { verPortafolio: 'Ver portafolio', leerBlog: 'Ver todo', verPerfil: 'Perfil completo', ultimos: 'Escritos', trabajo: 'Proyectos', ahora: 'Hoy', bio: ['Soy ingeniero full stack en Cali, Colombia. Llevo más de seis años construyendo productos web, móviles y en la nube, y hoy me enfoco en llevar IA a software que la gente usa de verdad.', 'Trabajo en NYXN, donde desarrollo con un flujo de agentes de Claude Code: primero la especificación, luego el código, y siempre una revisión humana antes de entregar. En paralelo construyo Orkesta y estudio para AI Engineer; aquí escribo lo que voy aprendiendo.'], foto: 'Foto de Andres Cortes' },
    cv: { detalles: 'Ver detalles', otros: 'Otros', titulo: 'Perfil profesional', experiencia: 'Experiencia', educacion: 'Educación', habilidades: 'Habilidades', idiomas: 'Idiomas', proyectos: 'Proyectos destacados', personales: 'Proyectos personales', foto: 'Foto de Andres Cortes', fortalezas: 'Fortalezas', perfil: 'Perfil', imprimir: 'Para guardarlo en PDF, usa Imprimir en tu navegador.' },
    portafolio: { titulo: 'Portafolio', intro: 'Aplicaciones que he construido a lo largo de mi carrera.', stack: 'Tecnologías', rol: 'Rol', volver: '← Volver al portafolio', enlace: 'Ver la aplicación', imagen: 'Imagen', de: 'de', cerrar: 'Cerrar', anterior: 'Anterior', siguiente: 'Siguiente', vacio: 'Pronto habrá proyectos aquí.', confidencial: 'Sin imágenes por acuerdos de confidencialidad con el cliente o la empresa.', ver: 'Ver caso' },
    blog: { titulo: 'Blog', intro: 'Lo que voy aprendiendo y aplicando en mi camino a AI Engineer.', calendario: 'Calendario', todos: 'Todos los posts', delDia: 'Posts del', ninguno: 'No hay posts ese día.', mesAnterior: 'Mes anterior', mesSiguiente: 'Mes siguiente', volver: '← Volver al blog', vacio: 'Todavía no hay posts.', verTodos: 'Ver todos' },
    dias: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
        pie: 'Hecho a mano con Astro.',
  },
  en: {
    nombreIdioma: 'English',
    cambiar: 'Español',
    nav: { inicio: 'Home', cv: 'Profile', portafolio: 'Portfolio', blog: 'Blog' },
    inicio: { verPortafolio: 'See portfolio', leerBlog: 'See all', verPerfil: 'Full profile', ultimos: 'Writing', trabajo: 'Projects', ahora: 'Today', bio: ['I’m a full stack engineer in Cali, Colombia. I’ve spent 6+ years building web, mobile and cloud products, and today I focus on bringing AI into software people actually use.', 'I work at NYXN, where I build with a Claude Code agent workflow: the spec first, then the code, and always a human review before shipping. On the side I’m building Orkesta and studying to become an AI Engineer; I write here about what I learn.'], foto: 'Photo of Andres Cortes' },
    cv: { detalles: 'See details', otros: 'Other', titulo: 'Professional profile', experiencia: 'Experience', educacion: 'Education', habilidades: 'Skills', idiomas: 'Languages', proyectos: 'Featured projects', personales: 'Personal projects', foto: 'Photo of Andres Cortes', fortalezas: 'Strengths', perfil: 'Profile', imprimir: "To save it as a PDF, use your browser's Print." },
    portafolio: { titulo: 'Portfolio', intro: "Applications I've built throughout my career.", stack: 'Stack', rol: 'Role', volver: '← Back to portfolio', enlace: 'See the app', imagen: 'Image', de: 'of', cerrar: 'Close', anterior: 'Previous', siguiente: 'Next', vacio: 'Projects coming soon.', confidencial: 'No images due to confidentiality agreements with the client or company.', ver: 'View case' },
    blog: { titulo: 'Blog', intro: "What I'm learning and applying on my way to becoming an AI Engineer.", calendario: 'Calendar', todos: 'All posts', delDia: 'Posts from', ninguno: 'No posts on that day.', mesAnterior: 'Previous month', mesSiguiente: 'Next month', volver: '← Back to the blog', vacio: 'No posts yet.', verTodos: 'See all' },
    dias: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        pie: 'Handmade with Astro.',
  },
} as const;
