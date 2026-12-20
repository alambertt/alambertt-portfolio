import { CONTACT_EMAIL } from './site-config'

export type AboutLang = 'es' | 'en'

export const aboutContent = {
  es: {
    slug: 'sobre-mi',
    altSlug: 'about',
    seo: {
      title: 'Angel Lambertt | Senior Full Stack Software Engineer',
      description: 'Senior Full Stack Software Engineer en Jupiter, Florida. 9+ años creando aplicaciones web, productos cloud-native, infraestructura AWS/CDK y soluciones con IA.',
    },
    heading: 'Angel Lambertt',
    manifesto: 'Construyo software end-to-end: frontend, backend, cloud e IA aplicada.',
    subtitle: 'Senior Full Stack Software Engineer · Cloud Engineer · Solutions Architect',
    location: 'Jupiter, Florida, United States',
    lastUpdated: 'Diciembre 2026',
    bio: [
      'Nací en Cuba. Desde pequeño me interesaron las matemáticas, pero no toqué una computadora hasta la high school. La primera vez fue para aprender Pascal y resolver ejercicios de programación de concurso. Después entendí que podía escribir algo en mi máquina y ponerlo en un servidor al alcance de cualquiera con internet. La programación web se convirtió en lo que quería hacer. Este oficio sostuvo a mi familia durante la crisis económica en Cuba, y eventualmente me trajo a los Estados Unidos. Lo que más me sigue gustando hoy es lo mismo de entonces: me siento con alguien que tiene un problema real de negocio, trabajamos juntos la abstracción, y lo llevo a código que pueden usar.',
      'Hoy esa es mi profesión. Senior full-stack y cloud engineer, 9+ años ya. Mayormente remoto, entre freelance, contract y full-time.',
      'Día a día trabajo con TypeScript, Python y Go. React en el frontend, Node.js y FastAPI en el backend, AWS y GCP para cloud.',
      'Actualmente trabajo en infraestructura AWS y seguridad en Argus. Antes fui cofundador técnico de Relampo, hice desarrollo full-stack en SkillMil y trabajé en plataformas cloud para Targeted Bioscience y sistemas IoT en Costa Farms.',
    ],
    roles: ['Senior Full Stack Software Engineer', 'Cloud Engineer', 'Solutions Architect'],
    timelineHeading: 'Trayectoria',
    timeline: [
      { period: 'May 2025 - Presente', role: 'Senior Software Engineer', company: 'Argus Enterprises Serv Group', desc: 'Dos plataformas enterprise/ERP para clientes industriales: AWS, CDK/IaC, CI/CD, monitoring, seguridad, frontend/backend y FastAPI' },
      { period: 'Experiencia anterior · Inicio: nov 2025', role: 'Cofounder', company: 'Relampo', desc: 'SaaS distribuido, tooling Go y arquitectura AWS' },
      { period: 'Experiencia anterior · Inicio: nov 2024', role: 'Senior Software Developer', company: 'SkillMil', desc: 'Full-stack, AWS y agentes chatbot con IA' },
      { period: 'Aug 2024 - Sep 2025', role: 'Senior Software Engineer', company: 'Targeted Bioscience', desc: 'Frontend cloud, Python, GCP y procesamiento de imágenes' },
      { period: 'Jul 2022 - May 2024', role: 'Full Stack Engineer', company: 'Costa Farms', desc: 'Angular, plataforma smart greenhouse, IoT y automatización industrial' },
    ],
    projectsHeading: 'Proyectos',
    projects: [
      { name: 'Argus Enterprises Serv Group', desc: 'Dos plataformas enterprise/ERP para clientes industriales: AWS con CDK/IaC, CI/CD, monitoring y seguridad', href: '/#projects' },
      { name: 'Relampo SaaS Platform', desc: 'SaaS distribuido, performance tooling en Go y arquitectura cloud', href: '/#projects' },
      { name: 'Recruiting Platform Features', desc: 'Funcionalidades full-stack, servicios AWS y chatbots con IA para SkillMil', href: '/#projects' },
    ],
    certificationsHeading: 'Certificaciones',
    certifications: [
      { org: 'Google', items: ['Kubernetes in Google Cloud'] },
      { org: 'EF SET', items: ['English Certificate 59/100 (B2 Upper Intermediate)'] },
    ],
    educationHeading: 'Educación',
    education: [
      'Universidad de Ciencias Informáticas, Cuba — Bachelor\'s Degree in Computer Science (2014)',
    ],
    communityHeading: 'Stack',
    community: [
      { title: 'TypeScript, JavaScript, Python, Go', platform: 'Languages', href: '/#tech' },
      { title: 'React, Angular, Node.js, FastAPI', platform: 'Application Stack', href: '/#tech' },
      { title: 'AWS, GCP, AWS CDK, Serverless, IaC', platform: 'Cloud', href: '/#tech' },
    ],
    faqHeading: 'Preguntas frecuentes',
    faq: [
      { q: '¿Quién es Angel Lambertt?', a: 'Senior Full Stack Software Engineer basado en Jupiter, Florida. Nacido en Cuba, con 9+ años construyendo aplicaciones web, productos cloud-native en AWS y software con IA aplicada.' },
      { q: '¿Qué roles busca?', a: 'Roles remotos en US: Senior Full Stack Engineer, Senior Cloud Engineer o Solutions Architect. El trabajo híbrido funciona si está a distancia razonable de Palm Beach, FL.' },
      { q: '¿Cómo contactarlo?', a: `Email: ${CONTACT_EMAIL}. También en LinkedIn (linkedin.com/in/alambertt) y GitHub (github.com/alambertt).` },
      { q: '¿Cómo entró en el mundo del software?', a: 'Creció en Cuba y no tocó una computadora hasta la high school, donde aprendió Pascal para ejercicios de programación de concurso. La programación web lo enganchó cuando entendió que podía poner algo en un servidor al alcance de cualquiera con internet. Este oficio sostuvo a su familia durante la crisis económica en Cuba y eventualmente lo trajo a los Estados Unidos.' },
    ],
    connectHeading: 'Conectar',
    email: CONTACT_EMAIL,
  },
  en: {
    slug: 'about',
    altSlug: 'sobre-mi',
    seo: {
      title: 'Angel Lambertt | Senior Full Stack Software Engineer',
      description: 'Senior Full Stack Software Engineer in Jupiter, Florida. 9+ years building web applications, cloud-native products, AWS/CDK infrastructure, and AI-powered solutions.',
    },
    heading: 'Angel Lambertt',
    manifesto: 'I build software end-to-end: frontend, backend, cloud, and applied AI.',
    subtitle: 'Senior Full Stack Software Engineer · Cloud Engineer · Solutions Architect',
    location: 'Jupiter, Florida, United States',
    lastUpdated: 'December 2026',
    bio: [
      "I grew up in Cuba. I liked math from a young age, but I didn't touch a computer until high school. The first one I used was for learning Pascal to solve programming contest exercises. Then I understood I could write something on my machine and put it on a server anyone with internet could reach. Web development became the thing I wanted to do. That craft kept my family fed through Cuba's economic crisis, and eventually it brought me to the United States. What I still like most today is the same as then: I sit down with someone who has a real business problem, we work out the abstraction, and I turn it into code they can use.",
      "Today that's my profession. Senior full-stack and cloud engineer, 9+ years now. Mostly remote, across freelance, contract, and full-time roles.",
      'Day to day I work with TypeScript, Python, and Go. React on the frontend, Node.js and FastAPI on the backend, AWS and GCP for cloud.',
      'I currently work on AWS infrastructure and security at Argus. My past experience includes cofounding Relampo, full-stack development at SkillMil, cloud platforms at Targeted Bioscience, and IoT systems at Costa Farms.',
    ],
    roles: ['Senior Full Stack Software Engineer', 'Cloud Engineer', 'Solutions Architect'],
    timelineHeading: 'Experience',
    timeline: [
      { period: 'May 2025 - Present', role: 'Senior Software Engineer', company: 'Argus Enterprises Serv Group', desc: 'Two enterprise/ERP platforms for industrial customers: AWS, CDK/IaC, CI/CD, monitoring, security, frontend/backend, and FastAPI' },
      { period: 'Past role · Started Nov 2025', role: 'Cofounder', company: 'Relampo', desc: 'Distributed SaaS, Go tooling, and AWS architecture' },
      { period: 'Past role · Started Nov 2024', role: 'Senior Software Developer', company: 'SkillMil', desc: 'Full-stack, AWS, and AI chatbot agents' },
      { period: 'Aug 2024 - Sep 2025', role: 'Senior Software Engineer', company: 'Targeted Bioscience', desc: 'Cloud frontend, Python, GCP, and image processing' },
      { period: 'Jul 2022 - May 2024', role: 'Full Stack Engineer', company: 'Costa Farms', desc: 'Angular, smart greenhouse platform, IoT, and industrial automation' },
    ],
    projectsHeading: 'Projects',
    projects: [
      { name: 'Argus Enterprises Serv Group', desc: 'Two enterprise/ERP platforms for industrial customers: AWS with CDK/IaC, CI/CD, monitoring, and security', href: '/#projects' },
      { name: 'Relampo SaaS Platform', desc: 'Distributed SaaS, Go performance tooling, and cloud architecture', href: '/#projects' },
      { name: 'Recruiting Platform Features', desc: 'Full-stack features, AWS services, and AI chatbots for SkillMil', href: '/#projects' },
    ],
    certificationsHeading: 'Certifications',
    certifications: [
      { org: 'Google', items: ['Kubernetes in Google Cloud'] },
      { org: 'EF SET', items: ['English Certificate 59/100 (B2 Upper Intermediate)'] },
    ],
    educationHeading: 'Education',
    education: [
      'Universidad de Ciencias Informáticas, Cuba — Bachelor\'s Degree in Computer Science (2014)',
    ],
    communityHeading: 'Stack',
    community: [
      { title: 'TypeScript, JavaScript, Python, Go', platform: 'Languages', href: '/#tech' },
      { title: 'React, Angular, Node.js, FastAPI', platform: 'Application Stack', href: '/#tech' },
      { title: 'AWS, GCP, AWS CDK, Serverless, IaC', platform: 'Cloud', href: '/#tech' },
    ],
    faqHeading: 'Frequently Asked Questions',
    faq: [
      { q: 'Who is Angel Lambertt?', a: 'Senior Full Stack Software Engineer based in Jupiter, Florida. Cuban-born, with 9+ years building web applications, cloud-native products on AWS, and AI-augmented software.' },
      { q: 'What roles is he targeting?', a: 'Remote roles in the US: Senior Full Stack Engineer, Senior Cloud Engineer, or Solutions Architect. Hybrid works if it is within commuting distance of Palm Beach, FL.' },
      { q: 'How can I contact him?', a: `Email: ${CONTACT_EMAIL}. Also on LinkedIn (linkedin.com/in/alambertt) and GitHub (github.com/alambertt).` },
      { q: 'How did he get into software?', a: 'He grew up in Cuba and did not touch a computer until high school, where he learned Pascal for programming contests. Web development hooked him when he realized he could put something on a server anyone with internet could reach. That craft sustained his family through Cuba\'s economic crisis and eventually brought him to the United States.' },
    ],
    connectHeading: 'Connect',
    email: CONTACT_EMAIL,
  },
} as const
