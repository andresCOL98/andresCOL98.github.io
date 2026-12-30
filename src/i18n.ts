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
    inicio: { hola: 'Hola, soy', verPortafolio: 'Ver portafolio', leerBlog: 'Leer el blog', verPerfil: 'Perfil completo', ultimos: 'Escritos recientes', trabajo: 'Trabajo seleccionado', ahora: 'Ahora', ahoraItems: ['Desarrollador full stack en NYXN, construyendo con un flujo agéntico de Claude Code.', 'Construyendo Orkesta, un ERP + CRM multi-tenant donde la IA arma los módulos.', 'Estudiando para AI Engineer: 60 semanas, construyendo a mano y escribiendo aquí lo que aprendo.'], intro: 'Ingeniero full stack en Cali, Colombia. Llevo más de seis años llevando productos web, móviles y en la nube a producción; hoy me enfoco en meter IA en software real sin bajar el estándar.', foto: 'Cali, CO' },
    cv: { titulo: 'Perfil profesional', experiencia: 'Experiencia', educacion: 'Educación', habilidades: 'Habilidades', idiomas: 'Idiomas', proyectos: 'Proyectos destacados', personales: 'Proyectos personales', foto: 'Foto de Andres Cortes', fortalezas: 'Fortalezas', perfil: 'Perfil', imprimir: 'Para guardarlo en PDF, usa Imprimir en tu navegador.' },
    portafolio: { titulo: 'Portafolio', intro: 'Aplicaciones que he construido a lo largo de mi carrera.', stack: 'Tecnologías', rol: 'Rol', volver: '← Volver al portafolio', enlace: 'Ver la aplicación', imagen: 'Imagen', de: 'de', cerrar: 'Cerrar', anterior: 'Anterior', siguiente: 'Siguiente', vacio: 'Pronto habrá proyectos aquí.', confidencial: 'Sin imágenes por acuerdos de confidencialidad con el cliente o la empresa.', ver: 'Ver caso' },
    blog: { titulo: 'Blog', intro: 'Lo que voy aprendiendo y aplicando en mi camino a AI Engineer.', calendario: 'Calendario', todos: 'Todos los posts', delDia: 'Posts del', ninguno: 'No hay posts ese día.', mesAnterior: 'Mes anterior', mesSiguiente: 'Mes siguiente', volver: '← Volver al blog', vacio: 'Todavía no hay posts.', verTodos: 'Ver todos' },
    dias: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
    contacto: { titulo: '¿Construimos algo juntos? Escríbeme.' },
    pie: 'Hecho a mano con Astro.',
  },
  en: {
    nombreIdioma: 'English',
    cambiar: 'Español',
    nav: { inicio: 'Home', cv: 'Profile', portafolio: 'Portfolio', blog: 'Blog' },
    inicio: { hola: "Hi, I'm", verPortafolio: 'See portfolio', leerBlog: 'Read the blog', verPerfil: 'Full profile', ultimos: 'Recent writing', trabajo: 'Selected work', ahora: 'Now', ahoraItems: ['Full stack developer at NYXN, shipping through a Claude Code agentic workflow.', 'Building Orkesta, a multi-tenant ERP + CRM where AI assembles the modules.', 'Studying to become an AI Engineer: 60 weeks, building by hand and writing here about what I learn.'], intro: 'Full stack engineer in Cali, Colombia. For 6+ years I’ve taken web, mobile and cloud products to production; today I focus on putting AI into real software without lowering the bar.', foto: 'Cali, CO' },
    cv: { titulo: 'Professional profile', experiencia: 'Experience', educacion: 'Education', habilidades: 'Skills', idiomas: 'Languages', proyectos: 'Featured projects', personales: 'Personal projects', foto: 'Photo of Andres Cortes', fortalezas: 'Strengths', perfil: 'Profile', imprimir: "To save it as a PDF, use your browser's Print." },
    portafolio: { titulo: 'Portfolio', intro: "Applications I've built throughout my career.", stack: 'Stack', rol: 'Role', volver: '← Back to portfolio', enlace: 'See the app', imagen: 'Image', de: 'of', cerrar: 'Close', anterior: 'Previous', siguiente: 'Next', vacio: 'Projects coming soon.', confidencial: 'No images due to confidentiality agreements with the client or company.', ver: 'View case' },
    blog: { titulo: 'Blog', intro: "What I'm learning and applying on my way to becoming an AI Engineer.", calendario: 'Calendar', todos: 'All posts', delDia: 'Posts from', ninguno: 'No posts on that day.', mesAnterior: 'Previous month', mesSiguiente: 'Next month', volver: '← Back to the blog', vacio: 'No posts yet.', verTodos: 'See all' },
    dias: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    contacto: { titulo: 'Building something? Let’s talk.' },
    pie: 'Handmade with Astro.',
  },
} as const;
