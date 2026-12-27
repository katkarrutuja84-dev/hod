import { GalleryItem, JourneyMilestone, ProfileData } from '../types/portfolio';

export const EDITORIAL_IMAGES = {
  heroBackdrop: '/src/assets/images/hod_atrium_backdrop_1798379810664.jpg',
  teachingStillLife: '/src/assets/images/hod_teaching_stilllife_1798379810657.jpg',
  computingPrism: '/src/assets/images/hod_computing_prism_1798379812770.jpg',
  campusCourtyard: '/src/assets/images/hod_campus_courtyard_1798379810584.jpg',
} as const;

export const DYPCOEI_URL = 'https://dypcoeiincubationcentre.com/index.html';

export const DEFAULT_MILESTONES: JourneyMilestone[] = [
  {
    id: 'ms-hod-chapter',
    period: 'Current Chapter',
    category: 'Leadership',
    title: 'Head of Department — Computer Engineering',
    subtitle: 'Stepping into departmental stewardship with kindness and clarity',
    description:
      'Leading the Department of Computer Engineering with a focus on academic excellence, faculty collaboration, student empowerment, and a welcoming environment for innovation.',
    isCurrent: true,
  },
  {
    id: 'ms-education',
    period: 'Editable Entry',
    category: 'Education',
    title: 'Educational Qualifications',
    subtitle: 'Space reserved strictly for verified degrees and institutions',
    description:
      'Add verified academic credentials, universities, specializations, and graduation years using the Personalize Profile panel.',
  },
  {
    id: 'ms-experience',
    period: 'Editable Entry',
    category: 'Experience',
    title: 'Professional & Teaching Experience',
    subtitle: 'Space reserved for verified roles and years of service',
    description:
      'Record verified teaching positions, departmental responsibilities, and courses guided across your academic career.',
  },
  {
    id: 'ms-initiatives',
    period: 'Editable Entry',
    category: 'Departmental Initiatives',
    title: 'Academic Contributions & Departmental Initiatives',
    subtitle: 'Workshops, conferences, research mentoring, and outreach',
    description:
      'Document verified departmental events, faculty collaborations, industry interactions, and publications as they are shared.',
  },
  {
    id: 'ms-awards',
    period: 'Editable Entry',
    category: 'Awards & Recognitions',
    title: 'Awards & Recognitions',
    subtitle: 'Space reserved strictly for verified honors',
    description:
      'No unverified awards or dates are displayed. Add official recognitions directly through the profile editor anytime.',
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-atrium',
    src: EDITORIAL_IMAGES.heroBackdrop,
    title: 'Architecture of Thought',
    caption: 'Calm strength, light, and structure — visual inspiration for a modern Computer Engineering department.',
    category: 'Atmosphere',
    aspect: 'wide',
  },
  {
    id: 'gal-prism',
    src: EDITORIAL_IMAGES.computingPrism,
    title: 'Geometry of Innovation',
    caption: 'Inspired by structured algorithms, optical clarity, and interconnected systems thinking.',
    category: 'Department',
    aspect: 'landscape',
  },
  {
    id: 'gal-study',
    src: EDITORIAL_IMAGES.teachingStillLife,
    title: 'The Quiet Craft of Teaching',
    caption: 'Careful preparation, curiosity, and warmth behind every lecture and student conversation.',
    category: 'Events',
    aspect: 'landscape',
  },
  {
    id: 'gal-courtyard',
    src: EDITORIAL_IMAGES.campusCourtyard,
    title: 'Open Doors & Mentorship',
    caption: 'A welcoming campus atmosphere where students feel heard, supported, and encouraged to grow.',
    category: 'Mentorship',
    aspect: 'wide',
  },
];

export const DEFAULT_PROFILE_DATA: ProfileData = {
  portraitUrl: null,
  aboutBiography:
    'Behind every flourishing department is an educator whose care reaches far beyond syllabi and schedules. Pratiksha Kolhe brings together intellectual clarity, genuine kindness, and an unwavering devotion to academic growth — creating spaces where both students and colleagues feel respected, heard, and encouraged to reach further.',
  academicBackgroundNote:
    'To honor authenticity, this portfolio never invents degrees, career dates, statistics, or accolades. Verified academic qualifications, teaching history, metrics, and official contact details can be added directly through the Personalize Profile panel.',
  contact: {
    institution: '',
    email: '',
    phone: '',
    linkedin: '',
  },
  verifiedStats: [],
  milestones: DEFAULT_MILESTONES,
  gallery: DEFAULT_GALLERY,
};

export const ABOUT_FACETS = [
  {
    title: 'Academic Background',
    detail: 'Structured around verified institutional credentials ready to be personalized.',
  },
  {
    title: 'Educational Qualifications',
    detail: 'Reserved exclusively for authentic degrees and universities.',
  },
  {
    title: 'Teaching Experience',
    detail: 'Guided by clarity, patience, and deep respect for every learner.',
  },
  {
    title: 'Professional Expertise',
    detail: 'Anchored in thoughtful computer engineering education and academic care.',
  },
  {
    title: 'Leadership Journey',
    detail: 'Stepping into the Head of Department chapter with humility and vision.',
  },
  {
    title: 'Personal Values',
    detail: 'Kindness, approachability, honesty, curiosity, and quiet perseverance.',
  },
  {
    title: 'Teaching Philosophy',
    detail: 'Making complex concepts inviting while nurturing independent confidence.',
  },
  {
    title: 'Contributions to Education',
    detail: 'Dedicated to building a supportive department where people truly thrive.',
  },
] as const;

export const LEADERSHIP_PRIORITIES = [
  {
    index: '01',
    title: 'Academic Excellence',
    description:
      'Upholding strong engineering fundamentals, thoughtful curriculum delivery, and consistent scholarly standards.',
  },
  {
    index: '02',
    title: 'Faculty Collaboration',
    description:
      'Cultivating teamwork, mutual trust, open dialogue, and shared growth across every member of the department.',
  },
  {
    index: '03',
    title: 'Student Empowerment',
    description:
      'Encouraging every learner to discover their voice, ask bold questions, and build lasting self-belief.',
  },
  {
    index: '04',
    title: 'Innovation & Research',
    description:
      'Nurturing curiosity, project-based inquiry, and collaborative problem-solving that turns ideas into action.',
  },
  {
    index: '05',
    title: 'Industry Interaction',
    description:
      'Building meaningful bridges between classroom foundations and contemporary engineering practice.',
  },
  {
    index: '06',
    title: 'Technical Development',
    description:
      'Supporting hands-on mastery, systems reasoning, and adaptable engineering habits for a changing world.',
  },
  {
    index: '07',
    title: 'Departmental Growth',
    description:
      'Guiding sustainable progress through thoughtful planning, listening, and collective purpose.',
  },
  {
    index: '08',
    title: 'Positive Academic Environment',
    description:
      'Shaping a warm, inclusive, and respectful culture where kindness and excellence reinforce each other.',
  },
] as const;

export const LEADERSHIP_PILLARS = [
  {
    key: 'kindness',
    title: 'Kindness',
    subtitle: 'Empathy & approachability',
    description:
      'A supportive and approachable attitude that makes every student feel valued.',
    tone: 'lavender',
  },
  {
    key: 'intelligence',
    title: 'Intelligence',
    subtitle: 'Curiosity & clarity',
    description:
      'Encouraging analytical thinking, problem-solving, curiosity, and continuous learning.',
    tone: 'royal',
  },
  {
    key: 'inspiration',
    title: 'Inspiration',
    subtitle: 'Helping others rise',
    description:
      'Empowering students and faculty to discover their potential and achieve excellence.',
    tone: 'gold',
  },
] as const;

export const ENGINEERING_DOMAINS = [
  {
    id: 'software',
    title: 'Programming & Software Development',
    summary:
      'Building dependable software through strong algorithmic foundations, clean design, and collaborative engineering.',
    focus: 'Core problem-solving, data structures, design patterns, and maintainable engineering.',
    icon: 'Code2',
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    summary:
      'Exploring intelligent systems grounded in mathematical understanding and responsible, human-centered design.',
    focus: 'Supervised learning, model evaluation, ethical AI, and practical student projects.',
    icon: 'BrainCircuit',
  },
  {
    id: 'data-science',
    title: 'Data Science',
    summary:
      'Turning raw information into trustworthy insight through statistical reasoning, modeling, and clear storytelling.',
    focus: 'Data literacy, analytical rigor, reproducible pipelines, and visual communication.',
    icon: 'BarChart3',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    summary:
      'Safeguarding digital infrastructure through security-first engineering, cryptography fundamentals, and ethics.',
    focus: 'Defensive thinking, network resilience, secure coding, and responsible stewardship.',
    icon: 'ShieldCheck',
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    summary:
      'Understanding distributed systems, resilient architecture, scalability, and modern collaborative deployment.',
    focus: 'System reliability, modular services, resource efficiency, and cloud-native principles.',
    icon: 'Cloud',
  },
  {
    id: 'iot',
    title: 'Internet of Things',
    summary:
      'Connecting sensors, embedded computation, and intelligent software to address real-world community needs.',
    focus: 'Hardware-software integration, edge telemetry, and applied engineering prototypes.',
    icon: 'Cpu',
  },
  {
    id: 'emerging',
    title: 'Emerging Technologies',
    summary:
      'Encouraging adaptable curiosity as computing frontiers continue to evolve across disciplines.',
    focus: 'Continuous learning, critical evaluation of new tools, and interdisciplinary exploration.',
    icon: 'Compass',
  },
  {
    id: 'research',
    title: 'Research & Innovation',
    summary:
      'Guiding structured inquiry, experimentation, documentation, and creative engineering contributions.',
    focus: 'Literature review, hypothesis testing, prototyping, and collaborative innovation.',
    icon: 'FlaskConical',
  },
] as const;

export const TEACHING_PILLARS = [
  {
    title: 'Student-Centered Teaching',
    text: 'Listening closely to how learners think and adapting guidance with patience and care.',
  },
  {
    title: 'Practical Learning',
    text: 'Connecting foundational theory with hands-on exploration so knowledge endures.',
  },
  {
    title: 'Critical Thinking',
    text: 'Encouraging students to question assumptions, compare trade-offs, and reason clearly.',
  },
  {
    title: 'Creative Problem-Solving',
    text: 'Welcoming fresh approaches while grounding every solution in clarity and empathy.',
  },
  {
    title: 'Technical Confidence',
    text: 'Turning hesitation into steady self-assurance through practice and constructive support.',
  },
  {
    title: 'Mentorship',
    text: 'Walking alongside students as a steady guide through academic choices and growth.',
  },
  {
    title: 'Lifelong Learning',
    text: 'Modeling curiosity and humility in a field where discovery never pauses.',
  },
  {
    title: 'Professional Ethics',
    text: 'Rooting engineering capability in honesty, fairness, responsibility, and respect.',
  },
] as const;

export const MENTORSHIP_THEMES = [
  {
    title: 'Student Guidance',
    detail: 'Calm, thoughtful conversations that illuminate academic and personal decisions.',
  },
  {
    title: 'Academic Support',
    detail: 'Approachable help that transforms challenging concepts into moments of clarity.',
  },
  {
    title: 'Career Mentoring',
    detail: 'Purposeful preparation for industry, higher education, research, and entrepreneurship.',
  },
  {
    title: 'Technical Skill Development',
    detail: 'Consistent encouragement toward strong fundamentals and hands-on fluency.',
  },
  {
    title: 'Encouragement & Motivation',
    detail: 'Celebrating steady progress and renewing hope during demanding semesters.',
  },
  {
    title: 'Confidence Building',
    detail: 'Creating supportive spaces where learners share ideas and step forward bravely.',
  },
  {
    title: 'Personal Growth',
    detail: 'Nurturing character, empathy, composure, and leadership alongside technical strength.',
  },
] as const;

export const INSPIRATIONAL_QUOTES = [
  {
    text: 'Kindness makes leadership beautiful, and knowledge makes it powerful.',
    theme: 'On Leadership',
  },
  {
    text: 'A great educator does not simply teach students how to succeed; they inspire them to believe they can.',
    theme: 'On Teaching',
  },
  {
    text: 'True leadership begins with listening, grows through understanding, and shines through action.',
    theme: 'On Stewardship',
  },
  {
    text: 'Behind every confident student is someone who encouraged them to believe in themselves.',
    theme: 'On Mentorship',
  },
] as const;
