export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  yearSemester?: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  responsibilities: string[];
  aiConnection: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  workflow: string[];
  technologies: string[];
  evaluationMetrics?: string[];
  industrialRelevance: string;
}

export interface ResearchItem {
  title: string;
  publicationType: string;
  abstract: string;
  tags: string[];
  publicationUrl: string;
  publicationUrlNote: string;
}

export interface ProfileConfig {
  identity: {
    name: string;
    shortName: string;
    headline: string;
    heroIntro: string;
    summary: string;
    identityStatement: string;
  };
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    location: string;
    linkedin: string;
    github: string;
    resumeUrl: string;
  };
  navigation: NavItem[];
  aboutHighlights: {
    title: string;
    description: string;
  }[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  research: ResearchItem[];
}

export const profile: ProfileConfig = {
  identity: {
    name: 'GOKUL D.',
    shortName: 'GD',
    headline: 'Computer Science Engineer | AI & Machine Learning Specialist',
    heroIntro:
      'Bridging precision manufacturing and industrial quality control with Artificial Intelligence, Machine Learning, and Deep Learning to build practical, data-driven engineering solutions.',
    summary:
      'Engineering professional with hands-on experience in quality control, precision manufacturing, and production operations. Currently pursuing B.E. in Computer Science and Engineering (AI & ML). Interested in applying Artificial Intelligence, Machine Learning, Deep Learning, and data analytics to solve practical engineering problems. Combines industrial experience with software and AI knowledge.',
    identityStatement:
      'An engineer combining mechanical engineering knowledge, industrial quality-control experience, and Artificial Intelligence and Machine Learning to develop practical technology-driven solutions.',
  },
  contact: {
    phone: '+91 8939724477',
    phoneHref: 'tel:+918939724477',
    email: 'gokulsai70@gmail.com',
    emailHref: 'mailto:gokulsai70@gmail.com',
    location: 'Chennai, Tamil Nadu, India',
    linkedin: 'https://www.linkedin.com/in/gokuldhanasekaran/',
    github: 'https://github.com/GOKUL-Tech148',
    resumeUrl:
      'https://docs.google.com/document/d/1VSFvjalNPSXsgcg_OhyTEW995D2ObHyC/edit?usp=sharing&ouid=107249020130466708748&rtpof=true&sd=true',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Research', href: '#research' },
    { label: 'Contact', href: '#contact' },
  ],
  aboutHighlights: [
    {
      title: 'Mechanical & Precision Foundation',
      description:
        'Diploma in Mechanical Engineering (90%) with direct exposure to manufacturing tolerances, inspection workflows, and production reliability.',
    },
    {
      title: 'Industrial Quality Control',
      description:
        'Hands-on QA/QC experience at Larsen & Toubro and Turbo Energy Pvt. Ltd., maintaining ISO compliance, zero-defect output, and measurable defect reduction.',
    },
    {
      title: 'AI & Machine Learning Focus',
      description:
        'Pursuing B.E. in CSE (AI & ML), applying Machine Learning, Deep Learning, GNNs, and Explainable AI to predictive maintenance and engineering analytics.',
    },
  ],
  education: [
    {
      degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
      institution: 'Chennai Institute of Technology, Chennai',
      duration: '2025 – Present',
      yearSemester: '3rd Year, 5th Semester',
      scoreLabel: 'CGPA',
      scoreValue: '7.36',
      highlights: [
        'Specializing in Artificial Intelligence, Machine Learning, Deep Learning, and data analytics.',
        'Applying software engineering and AI methodologies to practical industrial and diagnostic problems.',
      ],
    },
    {
      degree: 'Diploma in Mechanical Engineering',
      institution: 'Sri Sowdambika Polytechnic College, Virudhu Nagar',
      duration: '2020 – 2023',
      scoreLabel: 'Percentage',
      scoreValue: '90%',
      highlights: [
        'Built strong fundamentals in mechanical systems, manufacturing processes, and engineering inspection.',
        'Established the domain foundation that informs predictive maintenance and industrial AI work.',
      ],
    },
  ],
  experience: [
    {
      company: 'Turbo Energy Pvt. Ltd.',
      role: 'Assembly Operator',
      location: 'Paiyanur',
      duration: 'December 2024 – July 2025',
      responsibilities: [
        'Supported quality assurance activities and cross-functional troubleshooting.',
        'Helped prevent downstream production failures.',
        'Worked toward daily production targets.',
        'Maintained a zero-defect output record.',
      ],
      aiConnection:
        'Strengthened root-cause troubleshooting and failure-prevention thinking that directly translates to predictive maintenance modeling and anomaly detection.',
    },
    {
      company: 'Larsen & Toubro',
      role: 'Quality Control',
      location: 'Coimbatore',
      duration: 'June 2023 – June 2024',
      responsibilities: [
        'Performed quality inspections and testing.',
        'Maintained 100% compliance with applicable ISO standards and specifications.',
        'Contributed to a 15% reduction in component defect rate.',
      ],
      aiConnection:
        'Developed structured inspection discipline and defect-analysis rigor applicable to data-driven quality analytics, process monitoring, and ML evaluation.',
    },
  ],
  skills: [
    {
      title: 'Programming and Data',
      subtitle: 'Core languages and data manipulation',
      skills: ['Python', 'SQL', 'Pandas', 'NumPy'],
    },
    {
      title: 'AI and Machine Learning',
      subtitle: 'Modeling paradigms and interpretability',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'Neural Networks',
        'Graph Neural Networks (GNN)',
        'Reinforcement Learning',
        'SHAP and Explainable AI',
      ],
    },
    {
      title: 'Frameworks and Libraries',
      subtitle: 'Model development and training ecosystems',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn'],
    },
    {
      title: 'Tools',
      subtitle: 'Version control and business intelligence',
      skills: ['Git', 'GitHub', 'Power BI', 'Tableau'],
    },
  ],
  projects: [
    {
      id: 'predictive-maintenance',
      title: 'Predictive Maintenance Using Machine Learning',
      category: 'Industrial AI & Machine Learning',
      summary:
        'Developed a machine-learning-based approach for predicting equipment failures. The project involves data preprocessing, feature engineering, model training, and evaluation to identify possible equipment failures and support predictive maintenance.',
      workflow: [
        'Data Preprocessing: Cleaning and structuring operational sensor and equipment records.',
        'Feature Engineering: Extracting informative signals relevant to degradation and failure patterns.',
        'Model Training: Training supervised machine learning models to distinguish normal operation from failure risk.',
        'Evaluation: Assessing model performance to support proactive maintenance decisions.',
      ],
      technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy'],
      industrialRelevance:
        'Directly motivated by hands-on manufacturing and quality-control experience in preventing downstream equipment and production failures.',
    },
    {
      id: 'brain-tumor-detection',
      title: 'Brain Tumor Detection Using CNN',
      category: 'Deep Learning & Computer Vision',
      summary:
        'Developed a deep-learning approach for classifying brain MRI images. The workflow includes image preprocessing, data augmentation, CNN model optimization, and evaluation.',
      workflow: [
        'Image Preprocessing: Preparing brain MRI scans for consistent model input.',
        'Data Augmentation: Expanding training diversity to improve generalization.',
        'CNN Model Optimization: Designing and tuning Convolutional Neural Network layers for classification.',
        'Evaluation: Measuring classification quality across standard diagnostic metrics.',
      ],
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Deep Learning'],
      evaluationMetrics: ['Accuracy', 'Precision', 'Recall', 'F1-score', 'Confusion Matrix'],
      industrialRelevance:
        'Applies rigorous inspection and classification discipline from quality control to automated medical image analysis.',
    },
  ],
  research: [
    {
      title: 'Autonomous Network Optimization Through Continual Learning',
      publicationType: 'IEEE Conference Paper',
      abstract:
        'Proposed a continual-learning framework combining Graph Neural Networks (GNN) and Deep Reinforcement Learning for autonomous communication network optimization.',
      tags: [
        'Continual Learning',
        'Graph Neural Networks (GNN)',
        'Deep Reinforcement Learning',
        'Autonomous Network Optimization',
      ],
      publicationUrl: 'https://ieeexplore.ieee.org/document/11722859',
      publicationUrlNote:
        'Publication link placeholder — add the official IEEE Xplore or paper URL in src/data/profile.ts once available.',
    },
  ],
};
