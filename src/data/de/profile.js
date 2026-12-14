import { personal as personalEn, languages as languagesEn } from '../personal.js';
import { skillCategories as skillCategoriesEn } from '../skills.js';

// German overrides. Contact details, links, etc. are inherited from the English file.
export const personal = {
  ...personalEn,
  title: 'Applied-AI- & Softwareentwickler',
  tagline: [
    'Ich baue angewandte KI-Systeme und Unternehmenssoftware.',
    'Python · LangGraph · RAG · C#/.NET · SQL',
  ],
  location: 'Hallbergmoos, Deutschland',
  about: `Hallo, ich bin Farhan Abid Ivan, M.Sc.-Absolvent der Informatik an der Technischen Universität München (Top 25 % in ML & NLP) und lebe in Deutschland. Ich verbinde Enterprise-Softwareentwicklung — C#/.NET, SQL, ERP-Module und Kunden-Onboarding — mit praktischem Prototyping angewandter KI mit LangChain, LangGraph, RAG und LLM-Agenten. Am liebsten übersetze ich komplexe Geschäfts- und Datenabläufe in messbare technische Lösungen.`,
  lastUpdated: {
    ...personalEn.lastUpdated,
    // dd.mm.yyyy is the German convention
    date: personalEn.lastUpdated.date.replaceAll('/', '.'),
  },
};

const languageNames = { English: 'Englisch', German: 'Deutsch', Bengali: 'Bengalisch' };
export const languages = languagesEn.map((l) => ({
  ...l,
  name: languageNames[l.name] ?? l.name,
  level: l.level === 'Native' ? 'Muttersprache' : l.level,
}));

const categoryTitles = {
  'Applied AI & Agents': 'Angewandte KI & Agenten',
  Languages: 'Programmiersprachen',
  Data: 'Daten',
  'Enterprise & Backend': 'Enterprise & Backend',
  'Cloud & DevOps': 'Cloud & DevOps',
  'Tools & Delivery': 'Tools & Vorgehen',
};
const skillNames = {
  'ETL Pipelines': 'ETL-Pipelines',
  'REST APIs': 'REST-APIs',
};
export const skillCategories = skillCategoriesEn.map((c) => ({
  ...c,
  title: categoryTitles[c.title] ?? c.title,
  skills: c.skills.map((s) => ({ ...s, name: skillNames[s.name] ?? s.name })),
}));
