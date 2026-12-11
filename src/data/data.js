export const CFG = {
  name: 'Maryam Attaria',
  email: 'maryamattariya2008@gmail.com',
  github: 'https://github.com/Maryam-attariya/Maryam-Haider',
  linkedin: 'https://www.linkedin.com/in/maryam-attaria-737893347/?isSelfProfile=true',
  whatsapp: '+923222416325',
  cv: '/cv.pdf',
  place: 'Karachi, Pakistan',
}

export const EJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

export const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['certificates', 'Certificates'],
  ['experience', 'Journey'],
  ['contact', 'Contact'],
]

export const STACK = [
  'HTML5',
  'CSS3',
  'JavaScript (ES6+)',
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'Bootstrap',
  'Vite',
  'Responsive Design',
]

export const SKILLS = [
  {
    t: 'Frontend Development',
    icon: 'Code2',
    s: [
      {
        name: 'HTML5',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      },
      {
        name: 'CSS3',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      },
      {
        name: 'JavaScript',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'React',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      },
    ],
  },
  {
    t: 'Styling & Design',
    icon: 'Palette',
    s: [
      {
        name: 'Tailwind CSS',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'Bootstrap',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      },
      {
        name: 'Responsive Design',
        icon: 'MonitorSmartphone',
      },
    ],
  },
  {
    t: 'Tools & Environment',
    icon: 'Wrench',
    s: [
      {
        name: 'GitHub',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      },
      {
        name: 'Vite',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
      },
      {
        name: 'VS Code',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
      },
      {
        name: 'Vercel',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
      },
    ],
  },
  {
    t: 'Backend Development',
    icon: 'Code2',
    s: [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'REST APIs', icon: 'MonitorSmartphone' },
    ],
  },
]

export const PROJECTS = [
  {
    n: 'Sahulat',
    d: 'A full-stack services platform that helps people find and access services, built with the MERN stack.',
    cat: ['React', 'Tailwind CSS', 'Express.js', 'Node.js', 'MongoDB'],
    image: '/projects/sahulat.png',
    g: ['#6D28D9', '#F0ABFC'],
    live: 'https://final-hackathon-xs1a.vercel.app/',
    code: 'https://github.com/Maryam-attariya/final-hackathon',
  },
  {
    n: 'Student Management System',
    d: 'A full-stack student management app for organizing student information and records, built with the MERN stack.',
    cat: ['React', 'Tailwind CSS', 'Express.js', 'Node.js', 'MongoDB'],
    image: '/projects/student management system.png',
    g: ['#1D4ED8', '#67E8F9'],
    live: 'https://student-management-system-u2cr.vercel.app/',
    code: 'https://github.com/Maryam-attariya/student_management_system',
  },
  {
    n: 'ShopWave',
    d: 'A responsive shopping experience built with React and Tailwind CSS.',
    cat: ['React', 'Tailwind CSS'],
    image: '/projects/shop wave.png ',
    g: ['#0F766E', '#5EEAD4'],
    live: 'https://shopwave-pk.vercel.app/',
    code: 'https://github.com/Maryam-attariya/react-ecommerce-web',
  },
  {
    n: 'SMIT Attendance Portal',
    d: 'A student attendance portal with a dashboard to view and track attendance records.',
    cat: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    image: '/projects/smit.webp',
    g: ['#0F766E', '#5EEAD4'],
    live: 'https://smit-student-portal-zeta.vercel.app/dashboard.html',
    code: 'https://github.com/Maryam-attariya/smit-student-portal',
  },
  {
    n: 'Talha Wood Work',
    d: 'A premium, responsive furniture website featuring elegant layouts and smooth scroll animations.',
    cat: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    image: '/projects/woodwork.webp',
    g: ['#1A3028', '#A8D600'],
    live: 'https://wood-work-three.vercel.app/',
    code: 'https://github.com/Maryam-attariya/Wood-work',
  },

]

export const CERTIFICATES = [
  {
    n: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy · Saylani Welfare International Trust',
    date: '08 Mar 2026',
    image: '/certificates/ai.PNG',
    link: '/certificates/ai.PNG',
  },
  {
    n: 'CSS Essentials',
    issuer: 'Cisco Networking Academy · Saylani Welfare International Trust',
    date: '31 Dec 2025',
    image: '/certificates/certificate css.PNG',
    link: '/certificates/certificate css.PNG',
  },
  {
    n: 'HTML Essentials',
    issuer: 'Cisco Networking Academy · Saylani Welfare International Trust',
    date: '31 Dec 2025',
    image: '/certificates/certificate html.PNG',
    link: '/certificates/certificate html.PNG',
  },
   {
    n: 'HTML CSS JS INTERNSHIP INTERN',
    issuer: 'INTERNEE.PK',
    date: 'Nov 2026',
    image: '/certificates/internee.png',
    link: '/certificates/internee.png',
  },
  {
    n: 'HTML CSS JS INTERNSHIP INTERN',
    issuer: 'INTERNEE.PK',
    date: 'Nov 2026',
    image: '/certificates/internee.png',
    link: '/certificates/internee.png',
  },
  {
    n: 'Frontend Development Internship',
    issuer: 'CodeAlpha',
    date: 'Jul 2026',
    image: '/certificates/c.PNG',
    link: '/certificates/c.PNG',
  },
]

export const TIMELINE = [

  [
    '2026',
    'MERN Stack Development',
    'Completed MERN Stack Development training and gained practical experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js.',
  ],
  [
    '2024 – 2026',
    'Intermediate (ICS)',
    'Completed Intermediate in Computer Science, developing a foundation in computer science and programming concepts.',
  ],
]
