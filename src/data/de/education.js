import { education as en } from '../education.js';

// Same order as the English list.
const translations = [
  {
    degree: 'M.Sc. Informatik',
    institution: 'Technische Universität München (TUM)',
    period: 'April 2022 — Juli 2025',
    focus: [
      'Abschlussnote: 2,3 (Top 25 % in allen ML- & NLP-Fächern)',
      'Maschinelles Lernen',
      'Natural Language Processing',
      'Masterarbeit: Toolkit für lokal gehostete LLMs',
    ],
  },
  {
    degree: 'B.Sc. Informatik',
    period: 'Januar 2014 — Februar 2018',
    focus: [
      'Datenbanken',
      'Softwarearchitektur',
      'Softwaretests',
      'Algorithmen',
      'Mensch-Computer-Interaktion',
      'Mathematik',
    ],
  },
];

export const education = en.map((e, i) => ({ ...e, ...translations[i] }));
