import { useLanguage } from '../contexts/LanguageContext';

// Tipo para definir los idiomas soportados
type Language = 'en' | 'es';

// Interfaz para la estructura de traducciones
interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

// Objeto que contiene todas las traducciones del sitio
const translations: Translations = {
  // Navegación
  'nav.home': {
    en: 'Home',
    es: 'Inicio'
  },
  'nav.projects': {
    en: 'Projects',
    es: 'Proyectos'
  },
  'nav.contact': {
    en: 'Contact',
    es: 'Contacto'
  },
  'nav.resume': {
    en: 'Resume',
    es: 'CV'
  },

  // Página de inicio
  'home.title': {
    en: 'Software Developer',
    es: 'Desarrollador de Software'
  },
  'home.subtitle': {
    en: 'Full Stack Developer',
    es: 'Desarrollador Full Stack'
  },
  'home.description': {
    en: 'I create scalable and maintainable digital solutions that balance simplicity, performance and long-term value.',
    es: 'Creo soluciones digitales escalables y mantenibles que equilibran simplicidad, rendimiento y valor a largo plazo.'
  },
  'home.about.title': {
    en: 'About Me',
    es: 'Sobre Mí'
  },
  'home.about.text': {
    en: "I'm a fun, responsible, and realistic person, focused on processes and results. I like things clear and simple. I feel comfortable working in multidisciplinary teams, where I can learn and contribute from different perspectives. I'm curious, direct, and have a genuine interest in continuous improvement.",
    es: 'Soy una persona divertida, responsable y realista, enfocada en procesos y resultados. Me gustan las cosas claras y simples. Me siento cómodo trabajando en equipos multidisciplinarios, donde puedo aprender y contribuir desde diferentes perspectivas. Soy curioso, directo, y tengo un interés genuino en la mejora continua.'
  },

  // Frente de Acero
  'projects.frenteDeAcero.title': {
    en: 'Frente de Acero — Strategy Game',
    es: 'Frente de Acero — Juego de Estrategia'
  },
  'projects.frenteDeAcero.description': {
    en: 'Real-time hex strategy game playable in the browser against AI. 20 maps, no install, no connection needed.',
    es: 'Juego de estrategia de hexágonos en tiempo real para jugar en el navegador contra la IA. 20 mapas, sin instalación ni conexión.'
  },

  // Pernos A-N
  'projects.pernosan.title': {
    en: 'Pernos A-N — Hitch Pins',
    es: 'Pernos A-N — Pernos de Enganche'
  },
  'projects.pernosan.description': {
    en: 'Landing page for a handmade hitch pin business in Ayacucho, Buenos Aires. Products sold through Mercado Libre.',
    es: 'Landing page para un negocio de pernos de enganche hechos a mano en Ayacucho, Buenos Aires. Ventas por Mercado Libre.'
  },

  // Kitau
  'projects.kitau.title': {
    en: 'Kitau — Smart Invoice Tracker',
    es: 'Kitau — Tu libreta de cuentas, inteligente'
  },
  'projects.kitau.description': {
    en: 'SaaS for businesses that sell on credit. Scan invoices with AI, track who owes you, and chat with Kita to manage your collections.',
    es: 'SaaS para negocios que venden y cobran después. Cargá facturas con IA, seguí quién te debe y chateá con Kita para gestionar tus cobros.'
  },

  // Página de proyectos
  'projects.title': {
    en: 'Projects',
    es: 'Proyectos'
  },
  'projects.description': {
    en: 'A brief selection of work and experiments...',
    es: 'Una breve selección de trabajos y experimentos...'
  },
  'projects.musicPlayer.title': {
    en: 'Vibra - Music & AI',
    es: 'Vibra - Música & IA'
  },
  'projects.musicPlayer.description': {
    en: 'Music streaming app that plays YouTube songs and generates AI artwork for each track. Built with React and NestJS.',
    es: 'App de streaming musical que reproduce canciones de YouTube y genera arte con IA para cada canción. Construida con React y NestJS.'
  },
  'projects.checkManager.title': {
    en: 'Check Manager',
    es: 'Gestor de Cheques'
  },
  'projects.checkManager.description': {
    en: 'Next.js app to register, track, and reconcile checks (issued/received) with SQL storage, statuses, due dates, and reports.',
    es: 'App Next.js para registrar, rastrear y conciliar cheques (emitidos/recibidos) con almacenamiento SQL, estados, fechas de vencimiento e informes.'
  },
  'projects.casino.title': {
    en: 'Casino Backend',
    es: 'Backend de Casino'
  },
  'projects.casino.description': {
    en: 'Object-oriented backend that simulates casino games including Blackjack, Sicbo, and Slot Machine using Node.js and TypeScript.',
    es: 'Backend orientado a objetos que simula juegos de casino incluyendo Blackjack, Sicbo y Slot Machine usando Node.js y TypeScript.'
  },
  'projects.ecommerce.title': {
    en: 'Supermarket Website',
    es: 'Web para Supermercado'
  },
  'projects.ecommerce.description': {
    en: 'Simple e-commerce website for a local supermarket with product catalog, shopping cart functionality, and integrated chatbot for customer support.',
    es: 'Sitio web e-commerce sencillo para un supermercado local con catálogo de productos, funcionalidad de carrito de compras y chatbot integrado para atención al cliente.'
  },
  'projects.taskManager.title': {
    en: 'Single Song Page',
    es: 'Página de una Canción'
  },
  'projects.taskManager.description': {
    en: 'Interactive website featuring a YouTube song with language switching and dark mode functionality. A beginner-friendly project showcasing front-end fundamentals.',
    es: 'Sitio web interactivo con una canción de YouTube que incluye cambio de idioma y modo oscuro. Proyecto principiante que muestra fundamentos de front-end.'
  },
  'projects.gymPlanner.title': {
    en: 'Gym Planner',
    es: 'Planificador de  Gimnasio'
  },
  'projects.gymPlanner.description': {
    en: 'Simple app for gym instructors to organize and assign weekly workout routines for their students.',
    es: 'Aplicación sencilla para que los instructores de gimnasio organicen y asignen rutinas de ejercicios semanales a sus alumnos.'
  },
  'projects.todoList.title': {
    en: 'To Do List',
    es: 'Lista de Tareas'
  },
  'projects.todoList.description': {
    en: 'Simple and clean task management application to add, complete, and delete daily tasks with local storage functionality.',
    es: 'Aplicación simple y limpia para gestionar tareas diarias con funciones para agregar, completar y eliminar tareas con almacenamiento local.'
  },
  'projects.carCheck.title': {
    en: 'Car Check',
    es: 'Car Check'
  },
  'projects.carCheck.description': {
    en: 'React application to register and track maintenance records for up to 3 vehicles. Feature-based architecture with TypeScript and local storage.',
    es: 'Aplicación React para registrar y hacer seguimiento del mantenimiento de hasta 3 vehículos. Arquitectura feature-based con TypeScript y almacenamiento local.'
  },
  'projects.cocktailApi.title': {
    en: 'Cocktail API',
    es: 'API de Cócteles'
  },
  'projects.cocktailApi.description': {
    en: 'Frontend application that consumes a cocktail API to display recipes and ingredients with a clean, responsive interface.',
    es: 'Aplicación frontend que consume una API de cócteles para mostrar recetas e ingredientes con una interfaz limpia y responsiva.'
  },
  'projects.viewProject': {
    en: 'View Project',
    es: 'Ver Proyecto'
  },
  'projects.underConstruction': {
    en: 'Under Construction',
    es: 'En Construcción'
  },

  // Página de contacto
  'contact.title': {
    en: 'Contact',
    es: 'Contacto'
  },
  'contact.description': {
    en: 'Tell me about your project or technical needs.',
    es: 'Cuéntame sobre tu proyecto o necesidades técnicas.'
  },
  'contact.form.name': {
    en: 'Name',
    es: 'Nombre'
  },
  'contact.form.email': {
    en: 'Email',
    es: 'Correo'
  },
  'contact.form.message': {
    en: 'Message',
    es: 'Mensaje'
  },
  'contact.form.send': {
    en: 'Send Message',
    es: 'Enviar Mensaje'
  },
  'contact.form.sending': {
    en: 'TRANSMITTING...',
    es: 'TRANSMITIENDO...'
  },
  'contact.form.success': {
    en: 'Message transmitted successfully',
    es: 'Mensaje transmitido exitosamente'
  },
  'contact.form.error': {
    en: 'Transmission failed',
    es: 'Transmisión fallida'
  },
  'contact.form.connectionError': {
    en: 'Connection lost',
    es: 'Conexión perdida'
  },
  'contact.thanks': {
    en: 'thanks for reaching out',
    es: 'gracias por contactarme'
  },

  // Página de currículum
  'resume.title': {
    en: 'Resume',
    es: 'Currículum'
  },
  'resume.download': {
    en: '⬇ Download PDF',
    es: '⬇ Descargar PDF'
  },
  'resume.downloadSuccess': {
    en: 'CV accessed successfully',
    es: 'CV accedido exitosamente'
  },
  'resume.summaryTitle': {
    en: 'Resume Summary',
    es: 'Resumen del CV'
  },
  'resume.summary.p1': {
    en: 'Full Stack Developer with experience in object-oriented programming, design patterns, and backend development with TypeScript. I have practical experience building and deploying web applications.',
    es: 'Desarrollador Full Stack con experiencia en programación orientada a objetos, patrones de diseño y desarrollo backend con TypeScript. Tengo experiencia práctica construyendo y desplegando aplicaciones web.'
  },
  'resume.summary.p2': {
    en: 'I specialize in JavaScript, TypeScript, Node.js, and React, with knowledge in RESTful API development, NestJS, and databases. Familiar with agile methodologies (Scrum), SOLID principles, and tools like Docker, Linux, and GitHub.',
    es: 'Me especializo en JavaScript, TypeScript, Node.js y React, con conocimientos en desarrollo de APIs RESTful, NestJS y bases de datos. Familiarizado con metodologías ágiles (Scrum), principios SOLID y herramientas como Docker, Linux y GitHub.'
  },
  'resume.summary.p3': {
    en: "I've developed notable projects such as a CRUD application for check management using NestJS and PostgreSQL. Currently training in soft skills like complex problem solving.",
    es: 'He desarrollado proyectos notables como una aplicación CRUD para gestión de cheques usando NestJS y PostgreSQL. Actualmente entrenando en habilidades blandas como resolución de problemas complejos.'
  },
  'resume.summary.p4': {
    en: "I'm a proactive person with a problem-solving mindset, capable of working independently and under pressure. I have a genuine interest in blockchain, financial markets, and continuous learning.",
    es: 'Soy una persona proactiva con vocacion para la resolución de problemas, capaz de trabajar independientemente y bajo presión. Tengo un interés genuino en blockchain, mercados financieros y aprendizaje continuo.'
  }
};

// Hook personalizado para manejar traducciones
const useTranslation = () => {
  // Obtener el idioma actual del contexto
  const { currentLang } = useLanguage();

  // Función para obtener traducción por clave
  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation key "${key}" not found`);
      return key;
    }
    return translation[currentLang] || translation.en || key;
  };

  return { t, currentLang };
};

export default useTranslation;