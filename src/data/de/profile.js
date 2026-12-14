import { personal as personalEn, languages as languagesEn, highlights as highlightsEn } from '../personal.js';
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

const highlightLabels = [
  'ML- & NLP-Fächer, M.Sc. Informatik an der TUM',
  'Antwortrelevanz durch den RAG-Pipeline-Microservice',
  'manuelle Fehler dank automatisierter Python- & SQL-ETL',
  'Nutzerbindung beim LLM-Toolkit der Masterarbeit',
];
export const highlights = highlightsEn.map((h, i) => ({
  ...h,
  value: h.value.replace('%', ' %'), // German spacing: 25 %
  label: highlightLabels[i] ?? h.label,
}));

const languageNotes = {
  English: 'fließend — gesamtes Studium auf Englisch',
  German: 'auf dem Weg zu B2',
};
const languageNames = { English: 'Englisch', German: 'Deutsch', Bengali: 'Bengalisch' };
export const languages = languagesEn.map((l) => ({
  ...l,
  name: languageNames[l.name] ?? l.name,
  level: l.level === 'Native' ? 'Muttersprache' : l.level,
  note: languageNotes[l.name] ?? l.note,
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
