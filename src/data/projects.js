export const projects = [
  {
    title: 'Mobile Budget Tracker',
    slug: 'mobile-budget-tracker',
    status: 'Completed',
    description:
      'A personal finance mobile app that tracks income, expenses, and overall spending habits through a custom full-stack architecture.',
    details:
      'The frontend was built in React Native with AI-assisted acceleration, while Tarun independently designed and implemented the Spring Boot backend and integrated the relational database layer.',
    stack: ['React Native', 'Spring Boot', 'Relational DB', 'REST APIs', 'AI-assisted development'],
    hosting: 'Self-hosted on personal laptop',
    selfHosted: true,
    highlights: ['Full-stack ownership', 'Backend built by Tarun', 'Personal project from scratch'],
  },
  {
    title: 'Calorie Tracker App',
    slug: 'calorie-tracker-app',
    status: 'WIP',
    description:
      'A mobile calorie tracking app designed to recognize food and provide smarter suggestions through a locally running LLM workflow.',
    details:
      'This project combines a React Native frontend with a Spring Boot backend and explores local inference for food recognition, recommendations, and privacy-conscious AI features.',
    stack: ['React Native', 'Spring Boot', 'Local LLM', 'Health-tech', 'Self-hosted'],
    hosting: 'Self-hosted on personal laptop',
    selfHosted: true,
    highlights: ['Local LLM integration', 'On-device inference direction', 'AI + health-tech focus'],
  },
  {
    title: 'Salesforce Budget Tracker',
    slug: 'salesforce-budget-tracker',
    status: 'Completed',
    description:
      'A budget tracking solution implemented fully inside the Salesforce ecosystem to manage financial records, reporting, and visibility.',
    details:
      'The solution demonstrates end-to-end Salesforce administration and development with custom objects, tailored fields, reports, and dashboards built to support practical budget workflows.',
    stack: ['Salesforce', 'Apex', 'Admin Configuration', 'Reports', 'Dashboards'],
    hosting: 'Salesforce org',
    selfHosted: false,
    highlights: ['End-to-end Salesforce configuration', 'Admin + dev coverage', 'Platform-native delivery'],
  },
];
