import { experience as en } from '../experience.js';

// Same order as the English list; `company` and `tech` are inherited.
const translations = [
  {
    role: 'ICT-Berater',
    period: 'Oktober 2026 — Heute',
    location: 'Ismaning, Deutschland',
    bullets: [
      'Modernisierung älterer C#/.NET-Unternehmensanwendungen mit mehrschichtigen MS-SQL-Server-Abhängigkeiten hin zu sauberen Code-First-Architekturen mit ASP.NET Core (.NET 8/10) und Entity Framework.',
      'Erstellung strukturierter technischer Dokumentation zu Codebasis-Architektur, Datenbankabhängigkeiten und Designentscheidungen.',
    ],
  },
  {
    role: 'Studentische Hilfskraft (Angewandte KI / NLP)',
    period: 'Juni 2025 — Juli 2025',
    location: 'Heilbronn, Deutschland',
    bullets: [
      'Entwurf, Containerisierung (Docker) und Deployment von LLM-Inferenz- und Evaluations-Workflows in einem interdisziplinären Forschungsteam.',
      'NLP-Bias-Erkennung implementiert und messbaren Bias über mehrere Modellarchitekturen hinweg mit Microsoft Fairlearn um 7 % reduziert.',
    ],
  },
  {
    role: 'Forschungspraktikum (NLP)',
    period: 'April 2024 — September 2024',
    location: 'München, Deutschland',
    bullets: [
      'Python-Pipelines für Topic Modeling mit GPT-NeoX-Embeddings entwickelt.',
      'Evaluations-Workflows über mehrere Checkpoints automatisiert (+10 % Genauigkeit).',
    ],
  },
  {
    role: 'Wissenschaftliche Hilfskraft (Data Engineering)',
    period: 'Oktober 2020 — Februar 2021',
    location: 'München, Deutschland',
    bullets: [
      'Automatisierte Python- und SQL-ETL-Pipelines für Web-Crawling, Annotation und Schemavalidierung entwickelt und gepflegt (-30 % manuelle Fehler).',
    ],
  },
  {
    role: 'Softwareentwickler',
    period: 'September 2018 — August 2019',
    location: 'Dhaka, Bangladesch',
    bullets: [
      'Entwurf und Umsetzung von ERP-Modulen in C# und ASP.NET MVC mit REST-API-Integrationen nach agilen Methoden.',
      'Leitung von Kundendatenmigrationen und Onboarding mit automatisierten SQL-ETL-Skripten — 20 % weniger Onboarding-Fehler und schnellere Go-Live-Umstellungen.',
    ],
  },
];

export const experience = en.map((job, i) => ({ ...job, ...translations[i] }));
