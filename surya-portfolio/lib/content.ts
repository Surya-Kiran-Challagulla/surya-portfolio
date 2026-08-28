export const PROFILE = {
  first: 'SURYA KIRAN',
  last: 'CHALLAGULLA',
  fullName: 'Surya Kiran Challagulla',
  role: 'Software Systems Engineer II',
  email: 'suryakiranchallagulla@gmail.com',
  phone: '+1 682 344 8850',
  phoneHref: 'tel:+16823448850',
  linkedin: 'https://www.linkedin.com/in/surya-c-7202b2190/',
  github: 'https://github.com/Surya-Kiran-Challagulla/',
  location: { city: 'DALLAS / TX', lat: '32.7767', lng: '−96.7970', tz: 'America/Chicago', tzLabel: 'CT' },
  version: 'VER 1.0.26',
  chips: ['04+ years', 'Full-stack · Cloud-native', 'USA'],
  portraitTag: 'SURYA KIRAN CHALLAGULLA — 2026',
} as const;

export const NAV = [
  { href: '#identity', label: 'Identity' },
  { href: '#career', label: 'Career' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
] as const;

export const STATEMENTS = [
  {
    heading: ['I build systems', 'that stay quiet', 'under load.'],
    body:
      'From mortgage-scale platforms to real-time data pipelines, my attention goes to predictable latency, honest observability, and interfaces that never make the user work for it.',
  },
  {
    heading: ['Full-stack,', 'end to end.'],
    body:
      'Java and Spring Boot underneath, React on top, Kafka and Spark moving the data between — turning product constraints into services that hold up when traffic and volume spike together.',
  },
] as const;

export const STATS = [
  { n: '04+', l: 'Years engineering' },
  { n: '40%', l: 'Faster data pipelines' },
  { n: '30%', l: 'Lighter resource footprint' },
] as const;

export const EDUCATION = [
  {
    degree: 'M.S. Computer Science',
    school: 'University of Maryland, Baltimore County · Baltimore, MD',
    when: 'Jan 2022 — Dec 2023',
  },
  {
    degree: 'B.Tech Computer Science',
    school: 'KL University · India',
    when: 'Jul 2016 — May 2020',
  },
] as const;

export const CURRENTLY = [
  { lead: 'Building', rest: 'cloud-native services at Mr. Cooper — Java, Spring Boot, React, and AWS.' },
  { lead: 'Working in', rest: 'real-time data: Kafka streams, Spark jobs, and ML-backed analytics.' },
  { lead: 'Open to', rest: 'senior full-stack and platform engineering roles, remote or hybrid.' },
] as const;

export const EXPERIENCE = [
  {
    company: 'Mr. Cooper',
    title: 'Software Systems Engineer II',
    when: 'Oct 2024 — Present',
    where: 'Remote, USA',
    body:
      'I work across the whole stack on cloud-native services — Java and Spring Boot behind React interfaces, with Kafka and Spark moving data underneath. The work is equal parts shaving latency and making the system legible: faster page loads, cheaper infrastructure, and monitoring that surfaces problems before anyone files a ticket.',
    notes: [
      'Theme: monoliths into microservices, without the drama',
      'Focus: real-time pipelines and ML-backed analytics',
      'Habit: test coverage that catches defects before release',
    ],
    tags: ['Java', 'Spring Boot', 'React.js', 'Node.js', 'AWS Lambda', 'Kafka', 'Spark', 'TensorFlow', 'GCP'],
  },
  {
    company: 'Infosys',
    title: 'Software Systems Engineer',
    when: 'Oct 2019 — Dec 2021',
    where: 'India',
    body:
      'Infosys is where I learned delivery discipline. I built client-server business applications in Java/J2EE, wired up Jenkins and Docker pipelines that pulled releases from bi-monthly down to weekly, and designed the reusable React components behind the TelebuHub client management platform.',
    notes: [
      'Craft: CI/CD that shortened the feedback loop',
      'Backbone: Java/J2EE, Azure, and reusable React',
      'Cleanup: legacy Python untangled and covered with Pytest',
    ],
    tags: ['Java / J2EE', 'React', 'Jenkins', 'Docker', 'Azure', 'Pytest', 'JIRA', 'Agile'],
  },
] as const;

export const PROJECTS = [
  {
    name: 'FinSight AI',
    body:
      'An AWS-native RAG engine combining FastAPI, LlamaIndex, and OpenSearch Serverless to surface real-time risk signals out of payment regulations and fraud narratives.',
    tags: ['AWS', 'RAG', 'LLM', 'FastAPI'],
    href: PROFILE.github,
  },
  {
    name: 'Decentralized File Sharing',
    body:
      'Peer-to-peer file transfer secured with RSA and AES, backed by a distributed hash table so peers discover each other quickly without leaning on a central broker.',
    tags: ['Java', 'Peer to peer', 'Encryption'],
    href: PROFILE.github,
  },
  {
    name: 'AI Customer Support Chatbot',
    body:
      'An Azure-hosted assistant with custom NLP pipelines that handles 1,000+ daily incidents through contextual, genuinely multi-turn conversations.',
    tags: ['AI', 'NLP', 'Azure'],
    href: PROFILE.github,
  },
  {
    name: 'Distributed Cache System',
    body:
      'A Redis-backed distributed cache using consistent hashing to keep services responsive even as nodes join and leave the cluster.',
    tags: ['Redis', 'Distributed', 'Cache'],
    href: PROFILE.github,
  },
] as const;

export const MARQUEE = [
  'Java', 'Python', 'TypeScript', 'Spring Boot', 'React', 'Node.js', 'AWS', 'Azure', 'GCP',
  'Kubernetes', 'Docker', 'Kafka', 'PostgreSQL', 'MongoDB', 'Jenkins', 'Spark', 'REST APIs', 'Microservices',
] as const;

export const SKILLS = [
  {
    key: 'languages',
    label: 'Languages',
    title: 'Programming languages',
    sub: 'Typed, scripted, and everything in between',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'C', 'C#', 'PHP', 'HTML', 'CSS', 'Bash / Shell'],
  },
  {
    key: 'frameworks',
    label: 'Frameworks',
    title: 'Frameworks & libraries',
    sub: 'The scaffolding I reach for first',
    items: ['Spring Boot', 'Spring MVC', 'React', 'Angular', 'Node.js', 'Hibernate', 'JPA', 'JDBC', '.NET Framework', 'Thymeleaf', 'Bootstrap', 'RESTful APIs', 'Swagger'],
  },
  {
    key: 'cloud',
    label: 'Cloud & DevOps',
    title: 'Cloud & DevOps',
    sub: 'Where the systems actually live',
    items: ['AWS EC2', 'AWS Lambda', 'AWS S3', 'AWS IAM', 'Azure', 'Google Cloud Platform', 'Docker', 'Kubernetes', 'Jenkins', 'Ansible', 'Rancher', 'Maven', 'Gradle', 'Git'],
  },
  {
    key: 'data',
    label: 'Data & AI',
    title: 'Data & AI',
    sub: 'Storage, streams, and models',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Oracle', 'SQL Server', 'Kafka', 'Apache Spark', 'TensorFlow', 'Scikit-Learn', 'Data mining', 'Informatica'],
  },
  {
    key: 'quality',
    label: 'Testing & Quality',
    title: 'Testing & quality',
    sub: 'Proof before deployment',
    items: ['JUnit', 'Mockito', 'Jest', 'React Testing Library', 'Pytest', 'Selenium', 'Postman', 'SonarQube', 'JIRA'],
  },
  {
    key: 'practice',
    label: 'Practice',
    title: 'Concepts & practice',
    sub: 'How the work gets done',
    items: ['Microservices', 'System design', 'System architecture', 'Design patterns', 'Object-oriented programming', 'Data structures', 'Cybersecurity', 'Agile (Scrum, Kanban)', 'TDD', 'BDD', 'CI/CD'],
  },
] as const;
