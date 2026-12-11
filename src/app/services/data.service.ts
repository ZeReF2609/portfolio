import { Injectable, inject } from '@angular/core';
import { User } from '../models/user.interface';
import { Project } from '../models/project.interface';
import { SkillCategory } from '../models/skill.interface';
import { ContactInfo } from '../models/contact.interface';
import { Certification, Event } from '../models/certification.interface';
import { Community, BlogPost } from '../models/community.interface';
import { Experience, Education } from '../models/experience.interface';
import certificationsData from '../data/certifications.json';
import { I18nService } from './i18n.service';
import {
  USER_EN, CONTACT_LOCATION_EN, PROJECTS_EN, EXPERIENCE_EN, SKILL_CATEGORIES_EN, SKILLS_EN,
  EDUCATION_EN, LANGUAGES_EN, EVENTS_EN, COMMUNITY_ROLES_EN, CERTIFICATIONS_EN
} from '../i18n/content.en';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private i18n = inject(I18nService);

  // Cuando el idioma es inglés, los getters fusionan las traducciones de i18n/content.en.ts
  private get en(): boolean {
    return this.i18n.lang() === 'en';
  }

  getUserData(): User {
    const user: User = {
      name: 'Wilder Rojas',
      profession: 'Analista de Datos Junior · Administrador de IA',
      description: 'Científico de Datos con más de 2 años de experiencia en desarrollo de software y análisis de datos en el sector manufacturero. Trabajo con Python (pandas, scikit-learn), SQL Server y Power BI para construir proyecciones de ventas, dashboards de KPIs y pipelines ETL automatizados con Prefect y Docker. Además, administro las herramientas de IA de la empresa.',
      email: 'wilderrojasmarin@gmail.com',
      location: 'Lima, Perú',
      profileImage: 'assets/images/profile.webp',
      socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/ZeReF2609/', icon: 'github' },
        { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/wilderrojasmarin/', icon: 'linkedin' },
        { platform: 'Instagram', url: 'https://www.instagram.com/zereff.26', icon: 'instagram' }
      ]
    };
    return this.en ? { ...user, ...USER_EN } : user;
  }

  getProjects(): Project[] {
    const projects: Project[] = [
      {
        id: 17,
        title: 'Studio — Plataforma de aprendizaje interactivo',
        description: 'Plataforma web multiusuario para estudiar con rutas de aprendizaje, cursos, exámenes y retos. Incluye una ruta pública de Ciencia de Datos y Machine Learning con consola de Python en el navegador (NumPy, Pandas, scikit-learn) sin instalar nada. Roles de administrador, tutor y estudiante con Supabase Auth y Row Level Security, notificaciones en tiempo real, certificados en PDF y app móvil instalable (PWA).',
        image: 'assets/project/studio_arch.svg',
        technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Pyodide', 'Vercel'],
        demoUrl: 'https://studio-aula.vercel.app',
        category: 'Web',
        caseStudy: {
          problem: 'Estudiar ciencia de datos y otras materias requería saltar entre PDFs, videos y herramientas que hay que instalar, sin seguimiento del avance.',
          data: 'Cursos, rutas, ejercicios, intentos y notas de cada estudiante guardados en PostgreSQL (Supabase), con acceso por rol.',
          analysis: 'App en Next.js con rutas de aprendizaje, exámenes con modos de seguridad y retos cronometrados; consola de Python con Pyodide para practicar en el navegador; panel de administración para asignar cursos y planes; políticas RLS y migraciones SQL versionadas.',
          result: 'Una sola plataforma en línea donde el estudiante aprende, practica código y rinde exámenes, y el tutor asigna contenido y revisa el avance en tiempo real.'
        }
      },
      {
        id: 16,
        title: 'Asistente RAG corporativo con GPTs',
        description: 'Asistente de IA que responde preguntas en lenguaje natural sobre documentos internos y datos de la empresa. Usa GPTs de ChatGPT Enterprise y una base vectorial para recuperar el contexto relevante antes de responder. En desarrollo. Proyecto de empresa (código privado).',
        image: 'assets/project/rag_gpts_arch.svg',
        technologies: ['ChatGPT Enterprise', 'GPTs', 'RAG', 'Vector DB', 'SQL Server'],
        category: 'Data',
        status: 'in-progress'
      },
      {
        id: 15,
        title: 'Pipeline ETL con Prefect y Docker',
        description: 'Pipelines ETL en Python orquestados con Prefect que extraen datos de archivos TXT y APIs y los cargan en SQL Server con cargas diarias programadas. Alertas automáticas cuando un flujo falla y entorno contenerizado con Docker (ETL y Jupyter). Alimenta los dashboards de Power BI del área. Proyecto de empresa (código privado).',
        image: 'assets/project/etl_prefect_arch.svg',
        technologies: ['Python', 'Prefect', 'Docker', 'SQL Server', 'Jupyter', 'APIs', 'Power BI'],
        category: 'Data',
        caseStudy: {
          problem: 'Las cargas de datos a SQL Server se hacían de forma manual, con riesgo de olvidos y errores.',
          data: 'Archivos TXT y respuestas de APIs que deben llegar cada día a SQL Server.',
          analysis: 'Flujos de Prefect en Python (extraer, transformar, cargar) con ejecución diaria programada y alertas ante fallos, corriendo en contenedores Docker junto al entorno de Jupyter.',
          result: 'Cargas diarias automáticas sin intervención manual y aviso inmediato cuando algo falla.'
        }
      },
      {
        id: 12,
        title: 'Titanic — Dashboard de supervivencia en Power BI',
        description: 'Dashboard en Power BI sobre 891 pasajeros del Titanic: KPIs y tasa de supervivencia por clase, sexo, grupo de edad y puerto de embarque. Modelo semántico con medidas DAX y columnas calculadas, Power Query para la carga y formato PBIP versionado en Git. Hallazgo clave: las mujeres sobrevivieron 4 veces más que los hombres (74 % vs 19 %).',
        image: 'assets/project/titanic_powerbi.webp',
        technologies: ['Power BI', 'DAX', 'Power Query (M)', 'PBIP / TMDL', 'Data Storytelling'],
        githubUrl: 'https://github.com/ZeReF2609/titanic-powerbi-dashboard',
        category: 'Data',
        caseStudy: {
          problem: '¿Qué factores explican quién sobrevivió al hundimiento del Titanic?',
          data: 'Conjunto train de Kaggle: 891 pasajeros y 12 variables, en un CSV con nombres que contienen comas.',
          analysis: 'Carga con Power Query (QuoteStyle CSV, tipos en-US), columnas calculadas (grupo de edad, clase, puerto), medidas DAX (tasa de supervivencia) y visuales por clase, sexo, edad y puerto.',
          result: 'Sobrevivió el 38.4 %; mujeres 74.2 % vs hombres 18.9 %; 1ª clase 63.0 % vs 3ª clase 24.2 %; niños de 0–12 años 58.0 %.'
        }
      },
      {
        id: 6,
        title: 'Finanzas360 — Gastos con OCR y Machine Learning',
        description: 'Sistema de finanzas personales que registra gastos a partir de la foto o PDF de una boleta/factura. Un microservicio de IA extrae emisor, RUC, fecha, total e ítems (EasyOCR + OpenCV) y clasifica cada producto en una categoría de gasto con KNN sobre embeddings semánticos (sentence-transformers), con reentrenamiento. Incluye API REST con JWT, dashboard y presupuestos.',
        image: 'assets/project/finanzas360_arch.svg',
        technologies: ['Python', 'FastAPI', 'EasyOCR', 'scikit-learn', 'sentence-transformers', '.NET 10', 'Dapper', 'SQL Server', 'Angular 20', 'Docker'],
        githubUrl: 'https://github.com/ZeReF2609/OCR',
        category: 'Data',
        caseStudy: {
          problem: 'Registrar gastos a mano es lento y propenso a errores.',
          data: 'Fotos/PDF de boletas y facturas peruanas (RUC, emisor, total, ítems).',
          analysis: 'EasyOCR + OpenCV extraen los campos; los ítems se clasifican con KNN (k=5) sobre embeddings multilingües (paraphrase-multilingual-MiniLM-L12-v2) con similitud coseno, reentrenable vía endpoint.',
          result: 'El usuario sube la boleta y obtiene el gasto categorizado, listo para el dashboard y los presupuestos.'
        }
      },
      {
        id: 7,
        title: 'Clasificación y Clustering — Breast Cancer Wisconsin',
        description: 'Análisis de Machine Learning supervisado y no supervisado: árbol de decisión para predecir tumores benignos/malignos (accuracy, precision, recall, F1 y matriz de confusión) y K-Means con método del codo y PCA para segmentación. Generación automática de la presentación de resultados con Python.',
        image: 'assets/project/ml_breast_cancer.webp',
        technologies: ['Python', 'pandas', 'scikit-learn', 'matplotlib', 'seaborn', 'Jupyter'],
        githubUrl: 'https://github.com/ZeReF2609/ml-breast-cancer-clasificacion',
        category: 'Data',
        caseStudy: {
          problem: 'Apoyar la detección de tumores malignos.',
          data: 'Dataset Breast Cancer Wisconsin: 569 muestras, 30 variables.',
          analysis: 'EDA y árbol de decisión; K-Means con método del codo y PCA para segmentación.',
          result: '158 de 171 casos de prueba bien clasificados (≈92 %); clusters coherentes con el diagnóstico.'
        }
      },
      {
        id: 13,
        title: 'Redes Neuronales con Keras — 5 casos prácticos',
        description: 'Cinco modelos de deep learning aplicados a problemas reales: diagnóstico de diabetes (MLP), precio de viviendas (regresión), clasificación de prendas Fashion-MNIST (CNN), detección de spam (Embedding) y predicción de ventas con series de tiempo (LSTM).',
        image: 'assets/project/redes_neuronales_arch.svg',
        technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'LSTM', 'NLP'],
        githubUrl: 'https://github.com/ZeReF2609/redes-neuronales-keras',
        category: 'Data'
      },
      {
        id: 8,
        title: 'Monitoreo de PLC en tiempo real (Industria 4.0)',
        description: 'Servicio para una planta industrial que lee en tiempo real los PLC de secadoras vía Modbus TCP, decodifica los registros, los persiste en SQL Server y los transmite a clientes web para dashboards operativos. Detección automática de nuevos equipos y despliegue como ejecutable. Proyecto de empresa (código privado).',
        image: 'assets/project/plc_monitoring_arch.svg',
        technologies: ['Python', 'Modbus TCP', 'SQL Server', 'Sockets', 'Multithreading', 'PyInstaller'],
        category: 'Data',
        caseStudy: {
          problem: 'Las lecturas de las secadoras industriales no estaban centralizadas.',
          data: 'Registros Modbus TCP de varios PLC (tiempo real, procesos, mantenimiento, pasos).',
          analysis: 'Servicio Python multihilo que decodifica los registros, los guarda en SQL Server y los emite por socket.',
          result: '35 % de mejora en la detección temprana de incidencias; datos disponibles para dashboards operativos.'
        }
      },
      {
        id: 9,
        title: 'FieldSync — Inspecciones de campo offline-first',
        description: 'App móvil para registrar inspecciones con fotografía sin depender de la conexión. Persistencia local con estados (pendiente, sincronizado, fallido), sincronización automática al recuperar red con reintentos y compresión de imágenes. Arquitectura con Cubit y pruebas unitarias.',
        image: 'assets/project/fieldsync.webp',
        technologies: ['Flutter', 'Dart', 'flutter_bloc', 'Hive', 'Camera', 'Mocktail'],
        githubUrl: 'https://github.com/ZeReF2609/FieldSync',
        category: 'Mobile'
      },
      {
        id: 10,
        title: 'Velocicommerce — E-commerce de alto rendimiento',
        description: 'E-commerce diseñado para alto tráfico: patrón BFF (Composite API) que reduce 10–15 peticiones por página a una sola, caché cache-aside, carrito y rate limiting en Redis, y pruebas de carga con k6. Frontend con SSR.',
        image: 'assets/project/velocicommerce_arch.svg',
        technologies: ['Go', 'Gin', 'Redis', 'MySQL', 'Nuxt 3', 'Vue 3', 'Docker', 'k6'],
        githubUrl: 'https://github.com/ZeReF2609/velocicommerce',
        category: 'Web'
      },
      {
        id: 11,
        title: 'Portal Corporativo (Intranet, RR.HH. y e-commerce)',
        description: 'Aplicación web corporativa desarrollada en equipo: portal del trabajador y boletas, control de visitas, cotizaciones, HelpDesk con notificaciones en tiempo real, tablero Scrum, reportes en Excel/PDF y módulos de e-commerce con IA generativa (Gemini). Autenticación con Active Directory. Proyecto de empresa (código privado).',
        image: 'assets/project/portal_corporativo_arch.svg',
        technologies: ['C#', 'ASP.NET Core MVC', 'SQL Server', 'MySQL', 'Vue.js', 'Gemini AI', 'Active Directory'],
        category: 'Web'
      },
      {
        id: 14,
        title: 'Mi Repositorio Académico — Planificador de horarios',
        description: 'Web app para estudiantes que organiza instituciones, ciclos y cursos; genera el cronograma y la vista semanal automáticamente, detecta choques de horario y guarda notas y archivos por curso. 100 % en el navegador, sin frameworks.',
        image: 'assets/project/horarios.webp',
        technologies: ['JavaScript', 'ES Modules', 'IndexedDB', 'HTML5', 'CSS3'],
        githubUrl: 'https://github.com/ZeReF2609/mi-repositorio-academico',
        category: 'Web'
      },
      {
        id: 1,
        title: 'Zafar E-Commerce',
        description: 'Plataforma de e-commerce moderna para ropa y accesorios. Incluye carrito persistente, sistema de checkout, cuenta de usuario, y panel de administración. Desarrollado con las últimas tecnologías.',
        image: 'assets/project/zafar_ecommerce.webp',
        technologies: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'ShadCN UI', 'Zustand', 'React Hook Form', 'Zod'],
        demoUrl: 'https://zafar-ecommerce-wp5b.vercel.app',
        githubUrl: 'https://github.com/ZeReF2609/zafarEcommerce',
        category: 'Web'
      },
      {
        id: 5,
        title: "expenseIQ V2",
        description: "Plataforma de inteligencia financiera para control de gastos y presupuestos. Reconocimiento automático de comprobantes (OCR) con IA (Gemini), dashboards analíticos en tiempo real, soporte multi-idioma y sistema de diseño 'Crimson' (Dark Mode nativo). Arquitectura serverless.",
        image: "assets/project/expense_iq_v2.webp",
        technologies: ["Next.js", "Firebase", "TypeScript", "Gemini AI", "Tailwind CSS", "Data Connect"],
        githubUrl: "https://github.com/ZeReF2609/expenseIQV2",
        category: "Web"
      },
      {
        id: 4,
        title: "expenseIQ",
        description: "Primera versión de la plataforma de control de gastos y presupuestos con OCR mediante Gemini, dashboards analíticos y arquitectura serverless.",
        image: "assets/project/expense_iq.webp",
        technologies: ["Next.js", "Firebase", "TypeScript", "Gemini AI", "Tailwind CSS", "Data Connect"],
        githubUrl: "https://github.com/ZeReF2609/expenseIQ",
        category: "Web"
      },
      {
        id: 3,
        title: 'Ticket Support App',
        description: 'Sistema multiplataforma para gestión de tickets de soporte técnico (roles, tickets, chat, calendario, dashboard y métricas). Arquitectura modular con Riverpod y SQLite; UI basada en Material 3 y componentes Syncfusion/FL Chart.',
        image: 'assets/project/ticket_support_app.webp',
        technologies: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'Syncfusion', 'FL Chart', 'Provider'],
        githubUrl: 'https://github.com/ZeReF2609/ticket_support_app',
        category: 'Mobile'
      },
      {
        id: 2,
        title: 'Portfolio Personal',
        description: 'Este portafolio: Angular con componentes standalone, Tailwind, sistema de temas personalizable y datos desacoplados en JSON para actualizar certificaciones sin tocar código.',
        image: 'assets/project/portafolio1.webp',
        technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
        demoUrl: 'https://wilder-rojas-marin.vercel.app',
        githubUrl: 'https://github.com/ZeReF2609/portfolio',
        category: 'Web'
      }
    ];
    if (!this.en) return projects;
    return projects.map(p => ({ ...p, ...(PROJECTS_EN[p.id] ?? {}) }));
  }

  getCertifications(): Certification[] {
    // Fuente única: src/app/data/certifications.json (fechas ISO YYYY-MM-DD). Más reciente primero.
    const certs = [...(certificationsData as Certification[])].sort((a, b) => b.date.localeCompare(a.date));
    if (!this.en) return certs;
    return certs.map(c => (CERTIFICATIONS_EN[c.id] ? { ...c, description: CERTIFICATIONS_EN[c.id] } : c));
  }

  getEvents(): Event[] {
    const events: Event[] = [
      {
        id: 1,
        title: 'Ethereum Lima Day 2025',
        organization: 'Ethereum Lima',
        location: 'Av. Arequipa 265, Lima, Perú',
        date: 'Mayo 2025',
        description: 'Charlas y workshops sobre Ethereum, Web3, blockchain y AI con ponentes nacionales e internacionales.',
        topics: ['Ethereum', 'Web3', 'Blockchain', 'AI'],
        folder: 'Ethereum2025',
        images: [
          'assets/events/Ethereum2025/1.webp',
          'assets/events/Ethereum2025/2.webp',
          'assets/events/Ethereum2025/3.webp',
          'assets/events/Ethereum2025/4.webp',
          'assets/events/Ethereum2025/5.webp',
          'assets/events/Ethereum2025/6.webp',
          'assets/events/Ethereum2025/7.webp',
          'assets/events/Ethereum2025/8.webp',
        ]
      },
      {
        id: 2,
        title: 'Firebase Day 2025',
        organization: 'GDG Callao',
        location: 'Universidad Peruana de Ciencias Aplicadas',
        date: 'Junio 2025',
        description: 'Conferencias y workshops centrados en Firebase, Cloud, Android, Flutter, Machine Learning y Vertex AI.',
        topics: ['Firebase', 'Cloud', 'Android', 'Flutter', 'ML', 'Vertex AI'],
        folder: 'FireBase2025',
        images: [
          'assets/events/FireBase2025/1.webp',
          'assets/events/FireBase2025/2.webp',
          'assets/events/FireBase2025/3.webp',
          'assets/events/FireBase2025/5.webp',
          'assets/events/FireBase2025/6.webp',
        ]
      },
      {
        id: 7,
        title: 'AI Developer Day: Build with AI',
        organization: 'GDG Callao',
        location: 'UPC San Miguel, Lima',
        date: 'Julio 2025',
        description: 'Jornada de charlas y talleres sobre desarrollo con inteligencia artificial: Machine Learning, TensorFlow, Gemini y Cloud.',
        topics: ['ML', 'TensorFlow', 'Gemini', 'Cloud']
      },
      {
        id: 3,
        title: 'Ng Conf Perú 2025',
        organization: 'GDG Callao',
        location: 'Universidad Tecnológica del Perú',
        date: 'Septiembre 2025',
        description: 'Conferencia internacional enfocada en Angular, mejores prácticas, casos de estudio y tendencias de desarrollo frontend.',
        topics: ['Angular', 'Frontend', 'Best Practices', 'Case Studies'],
        folder: 'NgConf2025',
        images: [
          'assets/events/NgConf2025/1.webp',
          'assets/events/NgConf2025/2.webp',
          'assets/events/NgConf2025/3.webp',
          'assets/events/NgConf2025/4.webp',
          'assets/events/NgConf2025/5.webp',
          'assets/events/NgConf2025/6.webp',
        ]
      },
      {
        id: 4,
        title: 'CodeOn 2025 (1ª edición)',
        organization: 'CodeOn / GDG',
        location: 'Av. Arequipa 265, Lima, Perú',
        date: 'Octubre 2025',
        description: 'Día de charlas, talleres y networking sobre AI, Android, DevOps, Firebase y desarrollo web.',
        topics: ['AI', 'Android', 'DevOps', 'Firebase', 'Web'],
        folder: 'CodeonN12025',
        images: [
          'assets/events/CodeonN12025/1.webp',
          'assets/events/CodeonN12025/2.webp',
          'assets/events/CodeonN12025/3.webp',
          'assets/events/CodeonN12025/4.webp',
          'assets/events/CodeonN12025/5.webp',
          'assets/events/CodeonN12025/6.webp',
          'assets/events/CodeonN12025/7.webp',
        ]
      },
      {
        id: 5,
        title: 'CodeOn 2025 (2ª edición)',
        organization: 'CodeOn / GDG',
        location: 'Av. Arequipa 265, Lima, Perú',
        date: 'Noviembre 2025',
        description: 'Talleres prácticos y sesiones técnicas sobre CI/CD (GitHub Actions), Docker, Kubernetes, Serverless, Firebase, Supabase, Android y Flutter.',
        topics: ['CI/CD', 'Docker', 'Kubernetes', 'Serverless', 'Firebase', 'Supabase', 'Android', 'Flutter', 'Web Performance', 'Observability'],
        folder: 'CodeonN22025',
        images: [
          'assets/events/CodeonN22025/1.webp',
          'assets/events/CodeonN22025/2.webp',
          'assets/events/CodeonN22025/3.webp',
          'assets/events/CodeonN22025/4.webp',
          'assets/events/CodeonN22025/5.webp',
          'assets/events/CodeonN22025/6.webp',
          'assets/events/CodeonN22025/7.webp',
          'assets/events/CodeonN22025/8.webp',
          'assets/events/CodeonN22025/9.webp',
        ]
      },
      {
        id: 6,
        title: 'DevFest Lima 2025',
        organization: 'GDG Lima (Google Developers Group)',
        location: 'UPC Campus Villa, 11 Avenida Alameda San Marcos, Chorrillos, 15067',
        date: 'Noviembre 2025',
        description: 'Conferencia anual de desarrolladores de GDG Lima enfocada en tecnologías emergentes de Google, AI/ML, Cloud, Web, Mobile, Flutter y Android.',
        topics: ['AI/ML', 'Cloud', 'GCP', 'Serverless', 'Web', 'Mobile', 'Flutter', 'Android', 'Security', 'Observability'],
        folder: 'DevFestLima2025',
        images: [
          'assets/events/DevFestLima2025/1.webp',
          'assets/events/DevFestLima2025/2.webp',
          'assets/events/DevFestLima2025/3.webp',
          'assets/events/DevFestLima2025/4.webp',
          'assets/events/DevFestLima2025/5.webp',
          'assets/events/DevFestLima2025/6.webp',
          'assets/events/DevFestLima2025/7.webp',
          'assets/events/DevFestLima2025/8.webp',
          'assets/events/DevFestLima2025/9.webp',
          'assets/events/DevFestLima2025/10.webp',
        ]
      }
    ];
    if (!this.en) return events;
    return events.map(e => ({ ...e, ...(EVENTS_EN[e.id] ?? {}) }));
  }

  getCommunities(): Community[] {
    const communities: Community[] = [
      { id: 1, name: 'GDG Callao', role: 'Miembro Activo', url: 'https://gdg.community.dev/gdg-callao/' },
      { id: 2, name: 'Platzi Community', role: 'Estudiante', url: 'https://platzi.com/' },
      { id: 3, name: 'Stack Overflow', role: 'Contributor' },
      { id: 4, name: 'GitHub Community', role: 'Open Source Contributor', url: 'https://github.com/ZeReF2609' }
    ];
    if (!this.en) return communities;
    return communities.map(c => ({ ...c, role: COMMUNITY_ROLES_EN[c.id] ?? c.role }));
  }

  getBlogPosts(): BlogPost[] {
    return [
      // Preparado para futuros artículos
    ];
  }

  // Cifras del resumen calculadas a partir de los datos (no hay que actualizarlas a mano)
  getStats(): { years: number; projects: number; certifications: number; technologies: number } {
    const firstJob = new Date(2024, 7, 1); // Prácticas profesionales, ago 2024
    const years = Math.max(1, Math.floor((Date.now() - firstJob.getTime()) / (365.25 * 24 * 3600 * 1000)));
    const technologies = new Set(this.getSkills().flatMap(c => c.skills.map(s => s.name))).size;
    return {
      years,
      projects: this.getProjects().length,
      certifications: this.getCertifications().length,
      technologies
    };
  }

  getCVUrl(): string {
    return this.en ? 'assets/cv_wilder_rojas_marin_en.pdf' : 'assets/cv_wilder_rojas_marin.pdf';
  }

  // Sin porcentajes: las habilidades se agrupan por área, sin autoevaluaciones numéricas.
  getSkills(): SkillCategory[] {
    const en = this.en;
    const group = (rawName: string, skills: string[]): SkillCategory => {
      const name = en ? (SKILL_CATEGORIES_EN[rawName] ?? rawName) : rawName;
      return {
        name,
        skills: skills.map(s => ({ name: en ? (SKILLS_EN[s] ?? s) : s, category: name }))
      };
    };
    return [
      group('Data & Analytics', ['Python', 'pandas', 'NumPy', 'scikit-learn', 'matplotlib', 'seaborn', 'Jupyter', 'Machine Learning']),
      group('Bases de Datos & SQL', ['SQL Server', 'SQL avanzado (CTEs, ventanas)', 'MySQL', 'MongoDB']),
      group('Visualización & BI', ['Power BI', 'DAX', 'Modelado de datos', 'Excel avanzado']),
      group('Desarrollo de Software', ['Java', 'C# / .NET', 'TypeScript', 'Angular', 'Next.js / React', 'Supabase', 'Flutter / Dart', 'FastAPI']),
      group('IA Generativa', ['ChatGPT Enterprise', 'GPTs personalizados', 'RAG', 'Bases vectoriales']),
      group('Ingeniería de Datos', ['ETL con Python', 'Prefect', 'Integración de APIs']),
      group('DevOps & Herramientas', ['Docker', 'Git', 'GitHub', 'GitLab', 'VS Code', 'Visual Studio']),
      group('Industrial & Metodologías', ['Lectura de PLC', 'Monitoreo eléctrico', 'Automatización', 'Scrum', 'Kanban', 'PMBOK'])
    ];
  }

  getEducation(): Education[] {
    const education: Education[] = [
      { institution: 'Universidad Privada del Norte', degree: 'Ingeniería de Sistemas Computacionales', period: 'Mar 2025 – En curso' },
      { institution: 'Instituto Superior Tecnológico Cibertec', degree: 'Computación e Informática', period: 'Oct 2020 – Dic 2024' }
    ];
    if (!this.en) return education;
    return education.map(e => ({ ...e, ...(EDUCATION_EN[e.institution] ?? {}) }));
  }

  getLanguages(): { name: string; level: string }[] {
    if (this.en) return LANGUAGES_EN.map(l => ({ ...l }));
    return [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio' }
    ];
  }

  getContactInfo(): ContactInfo {
    return {
      email: 'wilderrojasmarin@gmail.com',
      location: this.en ? CONTACT_LOCATION_EN : 'Perú'
    };
  }

  getExperience(): Experience[] {
    const experience: Experience[] = [
      {
        id: 4,
        company: 'Manufacturas San Isidro S.A.C.',
        position: 'Analista de Datos Junior · Administrador de IA',
        startDate: '2026-08',
        description: 'Administración de las herramientas de IA de la empresa, incluido ChatGPT Enterprise, y desarrollo en curso de un asistente RAG con GPTs y una base vectorial que responde preguntas sobre documentos internos y datos de la empresa. Pipelines ETL en Python orquestados con Prefect que extraen datos de archivos TXT y APIs y los cargan en SQL Server con cargas diarias programadas, eliminando procesos manuales; alertas automáticas cuando un flujo falla; ETL y entorno de Jupyter contenerizados con Docker. Dashboards interactivos en Power BI conectados a SQL Server, con análisis de valor por minuto y KPIs operativos para decisiones en tiempo real. Modelos de proyección de ventas en Python (pandas, scikit-learn) con pronósticos semanales para la planificación comercial y operativa. Consultas SQL avanzadas (CTEs, funciones de ventana, joins complejos) para reportes de producción. Reportes periódicos de proyección de valor minuto para identificar cuellos de botella.',
        current: true
      },
      {
        id: 1,
        company: 'Manufacturas San Isidro S.A.C.',
        position: 'Desarrollador Full Stack',
        startDate: '2025-02',
        endDate: '2026-07',
        description: 'Sistema de monitoreo de PLC en tiempo real: 35% de mejora en la detección temprana de incidencias industriales. Dashboards y reportes automatizados con Python y Flutter, reduciendo 30% el tiempo de elaboración de reportes productivos. Integración de APIs en C# y Python con lectura de PLC: 80% más eficiencia en captura y análisis de datos. Digitalización del proceso de visitas, reduciendo 40% los tiempos de validación manual.',
        current: false
      },
      {
        id: 2,
        company: 'Manufacturas San Isidro S.A.C.',
        position: 'Prácticas Profesionales',
        startDate: '2024-08',
        endDate: '2025-02',
        description: 'Configuración y administración de bases de datos (SQL Server, MySQL) para aplicaciones web, mejorando 25% la disponibilidad de la información. Medidas de seguridad que redujeron vulnerabilidades en 30%. Buenas prácticas de desarrollo con 20% de mejora en estabilidad y escalabilidad de sistemas internos.',
        current: false
      },
      {
        id: 3,
        company: 'Transporte Guías',
        position: 'Prácticas Pre Profesionales',
        startDate: '2023-09-21',
        endDate: '2023-10-20',
        description: 'Prácticas pre profesionales en Transporte Guías: apoyo en logística y coordinación de rutas, manejo de documentación de transporte y atención a clientes.',
        current: false
      }
    ];
    if (!this.en) return experience;
    return experience.map(e => ({ ...e, ...(EXPERIENCE_EN[e.id] ?? {}) }));
  }
}
