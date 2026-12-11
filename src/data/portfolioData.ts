export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: 'cyan' | 'blue' | 'violet';
}

export type SkillCategory = 'programming' | 'frontend' | 'database' | 'interests';

export interface SkillModule {
  name: string;
  icon: string;
  accent: 'cyan' | 'blue' | 'violet';
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  countLabel: string;
  accent: 'cyan' | 'violet';
  modules: SkillModule[];
}

export interface ProjectItem {
  id: string;
  detailId: string;
  number: string;
  categoryLabel: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  fallbackIcon: string;
  accent: 'cyan' | 'violet';
  stack: string[];
  repoUrl: string;
  problem: string;
  implementation: string;
  takeaways: string;
}

export interface EducationItem {
  id: string;
  period: string;
  status: 'Active' | 'Completed';
  degree: string;
  institution: string;
  description: string;
  accent: 'cyan' | 'violet';
}

export interface CredentialSlot {
  id: string;
  slotLabel: string;
  title: string;
  description: string;
  metaLabel: string;
  metaValue: string;
  year: string;
  icon: string;
  accent: 'cyan' | 'violet' | 'blue';
}

export const PORTFOLIO_IMAGES = {
  heroSphere:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJ1KnnXWP4dFS4-N4LlIyfSEa34a1H3Mb3xV2VRtuXrFjCc3lst0eo5qJmth1AVAfODIr5Qia-QAkg5QdghfhI_y3HLq7zQKzoqfBcZY5DSrmEF6Bm2SboYvhXcezxWi9qtn_zI5RKTAFCakeGTFdLwoybU7LZnQL58rR7szYcCl967sn-Nhdz-ZoHdyXsW_uyjXFDB_vDrjjd3L0FUt2F0Ent0OwJ2ldjf6FmCUluy9_vDBL0Cm-tDmNN',
  profileAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2tn9ojzZOt-nruwMpGD4-iPaZI07_LzXuNgAojVIqL2EnwJZ4qImgGW9C7FCPhzodWP7K6YXyhGXPckXRnPZTlc7hyX-Qyz-qBrXgwH9ZidefP2NxR8sNU8cjkbSTkrKa2lroIHTCk3U-d6DSGpl5YazXF1AIjS6r856EX4rRb2_0wLIR_Opx6GtCE21wl-Nsh6afpH0q_sg6YNn7RMrdfXuLiW11K4SbsS4QPVyqLuuThzebhFYq',
  projectExam:
    'https://lh3.googleusercontent.com/aida/ALJJyrANGwGC1qEdgy5cg-mQW2EAIzoXKZCrdGvRaH8RhapMEb9RvUDrgBTQ5W3-aKAiu4KnCHHSHJb4g8AQm2uDqke1FB8Ti2ehchXdzd7FIquAgMeHKCNXoCi1czH7p-kAP51VKPNeHjElG1kzx8Nu0xEe2mY2r3yU3ckC6Uveirxo1C570VzWhIFIHhrquPj-JFlTMh58bWa3hnp4SZqB9q1Bon_1scqVzVHt37eQt2LOit-60YgE6XgllV0u6Q',
  projectLabslot:
    'https://lh3.googleusercontent.com/aida/ALJJyrAhUp-LVUdO0ezfezdMDzZ07gcNycL80SEC-jJ7tFrB9SFdqSCL3A6S4_zJMOQ6SS4ij86SwvblJtlhRCpi7bQ0wTrYm1WPjaSvJA1XP0-jxeknf2-LoNlVlJsvR8xllD1tWRYOPCOTyFZzI9Vc_59YA2PtNnE57UXe1Jr7S8XMyyKq4jY5BKUQnZ3ZrJk9Y2-hn5XFFZ3t1FEsqObYY5T9t5VJTRd8oTEoQxXXLFWOfjM91JfsGsCY6w',
};

export const PROFILE = {
  name: 'Srishti Navin',
  shortMark: 'SN',
  tagline: 'Exploring Intelligence. Engineering Tomorrow.',
  roleLine: 'B.Tech CSE (AI & ML) Student · Aspiring AI & Software Developer',
  statusLine: 'Currently Learning · AI & Machine Learning',
  location: 'Bengaluru, Karnataka',
  university: 'REVA University (2026–2029)',
  coreLanguages: 'Python · Java · React',
  email: 'srishtinavin718@gmail.com',
  githubUrl: 'https://github.com/srishtin718',
  githubLabel: 'github.com/srishtin718',
  linkedinUrl: 'https://www.linkedin.com',
  bio: 'I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about technology, programming, problem-solving and building meaningful digital experiences.',
};

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'ai-ml',
    title: 'AI & ML Enthusiast',
    description:
      'Exploring machine learning foundations, neural architectures, and applied intelligence.',
    icon: 'neurology',
    accent: 'cyan',
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    description:
      'Building structured applications across Python, Java, React, and relational databases.',
    icon: 'code',
    accent: 'blue',
  },
  {
    id: 'problem-solving',
    title: 'Creative Problem Solving',
    description:
      'Breaking down complex academic and real-world workflows into clean software solutions.',
    icon: 'psychology',
    accent: 'violet',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Bridging my Diploma in IT with B.Tech AI & ML research, cybersecurity, and modern web tech.',
    icon: 'trending_up',
    accent: 'cyan',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    countLabel: '03 Modules',
    accent: 'cyan',
    modules: [
      { name: 'Python', icon: 'terminal', accent: 'cyan' },
      { name: 'Java', icon: 'deployed_code', accent: 'blue' },
      { name: 'C', icon: 'memory', accent: 'violet' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    countLabel: '04 Modules',
    accent: 'cyan',
    modules: [
      { name: 'HTML', icon: 'html', accent: 'cyan' },
      { name: 'CSS', icon: 'css', accent: 'blue' },
      { name: 'JavaScript', icon: 'javascript', accent: 'cyan' },
      { name: 'React', icon: 'widgets', accent: 'violet' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    countLabel: '02 Modules',
    accent: 'cyan',
    modules: [
      { name: 'MySQL', icon: 'database', accent: 'cyan' },
      { name: 'SQL', icon: 'table_view', accent: 'blue' },
    ],
  },
  {
    id: 'interests',
    title: 'Other Interests',
    countLabel: '03 Domains',
    accent: 'violet',
    modules: [
      { name: 'Artificial Intelligence', icon: 'neurology', accent: 'violet' },
      { name: 'Machine Learning', icon: 'model_training', accent: 'cyan' },
      { name: 'Web Development', icon: 'language', accent: 'blue' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'exam-system',
    detailId: 'project-detail-exam',
    number: '01',
    categoryLabel: 'Project 01 · Diploma Capstone',
    title: 'Online Examination System',
    summary:
      'A project developed to facilitate online examinations using Python, Java, HTML, CSS and Apache.',
    imageSrc: PORTFOLIO_IMAGES.projectExam,
    imageAlt: 'Online Examination System dark mode interface preview',
    fallbackIcon: 'quiz',
    accent: 'cyan',
    stack: ['Python', 'Java', 'HTML', 'CSS', 'Apache'],
    repoUrl: 'https://github.com/srishtin718',
    problem:
      'Built during the Diploma in Information Technology to digitize timed student assessments, streamline question delivery, and reduce manual grading overhead.',
    implementation:
      'Combined Python and Java logic with an Apache-served HTML/CSS interface for structured exam sessions, candidate authentication, and automated result processing.',
    takeaways:
      'Strengthened server deployment fundamentals on Apache, cross-language backend integration, and clean form-based UI design.',
  },
  {
    id: 'labslot',
    detailId: 'project-detail-labslot',
    number: '02',
    categoryLabel: 'Project 02 · Collaborative Web',
    title: 'LabSlot – Lab Availability Finder',
    summary:
      'A collaborative web development project featuring a React-based frontend dashboard to help users explore laboratory availability.',
    imageSrc: PORTFOLIO_IMAGES.projectLabslot,
    imageAlt: 'LabSlot Lab Availability Finder React dashboard preview',
    fallbackIcon: 'science',
    accent: 'violet',
    stack: ['React', 'JavaScript', 'HTML / CSS', 'Dashboard UI'],
    repoUrl: 'https://github.com/srishtin718',
    problem:
      'Designed to help students and faculty quickly discover open campus laboratories and available time slots without manual schedule checks.',
    implementation:
      'Built as a collaborative web application with a modular React frontend dashboard displaying room status, capacity indicators, and interactive slot filtering.',
    takeaways:
      'Gained hands-on experience in component-driven React state management, collaborative Git workflows, and responsive dashboard layouts.',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech-reva',
    period: '2026 – 2029 · Currently Pursuing',
    status: 'Active',
    degree: 'B.Tech Computer Science Engineering (AI & ML)',
    institution: 'REVA University, Bengaluru',
    description:
      'Specializing in Artificial Intelligence, Machine Learning, algorithms, and scalable software engineering.',
    accent: 'cyan',
  },
  {
    id: 'diploma-jss',
    period: 'Foundation · Completed',
    status: 'Completed',
    degree: 'Diploma in Information Technology',
    institution: 'JSS Polytechnic for Women, Mysuru',
    description:
      'Built core engineering foundations in programming, web technologies, database systems, and delivered the Online Examination System capstone.',
    accent: 'violet',
  },
];

export const DEFAULT_CREDENTIALS: CredentialSlot[] = [
  {
    id: 'slot-1',
    slotLabel: 'Slot 01 · Editable',
    title: 'AI & Machine Learning Specialization',
    description:
      'Slot for upcoming supervised learning, neural network, or Python data science certification.',
    metaLabel: 'Issuer',
    metaValue: 'Pending Provider',
    year: '2026+',
    icon: 'workspace_premium',
    accent: 'cyan',
  },
  {
    id: 'slot-2',
    slotLabel: 'Slot 02 · Editable',
    title: 'Hackathon Recognition',
    description:
      'Slot for collegiate hackathons, AI buildathons, or coding challenge recognitions at REVA University.',
    metaLabel: 'Event',
    metaValue: 'Pending Event',
    year: '2026+',
    icon: 'emoji_events',
    accent: 'violet',
  },
  {
    id: 'slot-3',
    slotLabel: 'Slot 03 · Editable',
    title: 'Cloud & Security Track',
    description:
      'Slot for future cloud computing, React frontend, or cybersecurity fundamentals certification.',
    metaLabel: 'Issuer',
    metaValue: 'Pending Provider',
    year: '2026+',
    icon: 'security',
    accent: 'blue',
  },
];
