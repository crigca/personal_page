import { useLanguage } from '../contexts/LanguageContext';

type Language = 'en' | 'es';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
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

  // Home page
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

  // Projects page
  'projects.title': {
    en: 'Projects',
    es: 'Proyectos'
  },
  'projects.description': {
    en: 'A brief selection of work and experiments...',
    es: 'Una breve selección de trabajos y experimentos...'
  },
  'projects.musicPlayer.title': {
    en: 'Music Player + AI',
    es: 'Reproductor Musical + IA'
  },
  'projects.musicPlayer.description': {
    en: 'App that plays music from YouTube and generates AI images based on each song. Backend in NestJS. Includes a React form for user input/prompts.',
    es: 'App que reproduce música de YouTube y genera imágenes con IA basadas en cada canción. Backend en NestJS. Incluye formulario React para input/prompts del usuario.'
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
    en: 'TypeScript OOP backend that simulates a casino (roulette, slots, blackjack), bankroll management, and testable services.',
    es: 'Backend TypeScript OOP que simula un casino (ruleta, slots, blackjack), gestión de bankroll y servicios testeables.'
  },
  'projects.ecommerce.title': {
    en: 'E-commerce API',
    es: 'API E-commerce'
  },
  'projects.ecommerce.description': {
    en: 'RESTful API for an e-commerce platform with authentication, product management, shopping cart, and payment integration.',
    es: 'API RESTful para plataforma e-commerce con autenticación, gestión de productos, carrito de compras e integración de pagos.'
  },
  'projects.taskManager.title': {
    en: 'Task Management App',
    es: 'App Gestión de Tareas'
  },
  'projects.taskManager.description': {
    en: 'Full-stack task management application with real-time updates, team collaboration, and deadline tracking.',
    es: 'Aplicación full-stack de gestión de tareas con actualizaciones en tiempo real, colaboración en equipo y seguimiento de fechas límite.'
  },
  'projects.weather.title': {
    en: 'Weather Dashboard',
    es: 'Dashboard del Clima'
  },
  'projects.weather.description': {
    en: 'Interactive weather dashboard with location-based forecasts, charts, and weather alerts using external APIs.',
    es: 'Dashboard interactivo del clima con pronósticos basados en ubicación, gráficos y alertas climáticas usando APIs externas.'
  },
  'projects.viewProject': {
    en: 'View Project',
    es: 'Ver Proyecto'
  },

  // Contact page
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

  // Resume page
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
    en: "I've developed notable projects such as a CRUD application for check management using NestJS and PostgreSQL. Currently training in soft skills like complex problem solving, while also self-studying Solidity for blockchain development.",
    es: 'He desarrollado proyectos notables como una aplicación CRUD para gestión de cheques usando NestJS y PostgreSQL. Actualmente entrenando en habilidades blandas como resolución de problemas complejos, mientras también auto-estudio Solidity para desarrollo blockchain.'
  },
  'resume.summary.p4': {
    en: "I'm a proactive person with a problem-solving mindset, capable of working independently and under pressure. I have a genuine interest in blockchain, financial markets, and continuous learning.",
    es: 'Soy una persona proactiva con mentalidad de resolución de problemas, capaz de trabajar independientemente y bajo presión. Tengo un interés genuino en blockchain, mercados financieros y aprendizaje continuo.'
  }
};

const useTranslation = () => {
  const { currentLang } = useLanguage();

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