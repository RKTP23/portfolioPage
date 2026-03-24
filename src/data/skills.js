import {
  FaBrain,
  FaDatabase,
  FaGitAlt,
  FaJava,
  FaReact,
  FaServer,
} from 'react-icons/fa';
import {
  SiProgress,
  SiSalesforce,
  SiSpringboot,
  SiSqlite,
} from 'react-icons/si';

export const skills = [
  { label: 'Java', Icon: FaJava, tone: 'amber' },
  { label: 'Apex (Salesforce)', Icon: SiSalesforce, tone: 'cyan' },
  { label: 'LWC (Lightning Web Components)', Icon: SiSalesforce, tone: 'blue' },
  { label: 'Salesforce Admin', Icon: SiSalesforce, tone: 'ice' },
  { label: 'Spring Boot', Icon: SiSpringboot, tone: 'lime' },
  { label: 'React / React Native', Icon: FaReact, tone: 'blue' },
  { label: 'REST APIs', Icon: FaServer, tone: 'teal' },
  { label: 'SQL / Databases', Icon: FaDatabase, tone: 'amber' },
  { label: 'AI-Assisted Development', Icon: FaBrain, tone: 'lime' },
  { label: 'Git / GitHub', Icon: FaGitAlt, tone: 'orange' },
  { label: 'Platform Configuration', Icon: SiProgress, tone: 'cyan' },
  { label: 'Relational Data Modeling', Icon: SiSqlite, tone: 'ice' },
];
