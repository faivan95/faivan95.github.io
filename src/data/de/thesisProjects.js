import { thesisProjects as en } from '../thesisProjects.js';

// Same order as the English list; `domain`, link URLs and `tags` are inherited.
const translations = [
  {
    title: 'Skalierbares Python-Toolkit für lokal gehostete LLMs',
    type: 'Masterarbeit',
    description:
      'Ein skalierbares Python-Toolkit, um große Sprachmodelle lokal zu betreiben — mit LangChain-basierter Retrieval-Augmented Generation, CUDA-GPU-Beschleunigung und containerisierten Docker-Pipelines. Nach der Evaluation lag die Nutzerbindung bei 80 %.',
    functions: [
      'Betreibt LLMs auf lokaler Hardware statt über eine gehostete API.',
      'Retrieval-Augmented Generation (RAG) auf Basis von LangChain.',
      'CUDA-GPU-Beschleunigung für die Inferenz.',
      'Containerisierte Docker-Pipelines für reproduzierbares Deployment.',
      'Mit Nutzern evaluiert — 80 % Nutzerbindung nach der Evaluation.',
    ],
    linkLabels: [],
  },
  {
    title: 'FinTech Agent Engine',
    type: 'Projekt',
    description:
      'Ein in Docker containerisiertes Multi-Agenten-KI-System mit LangGraph, Human-in-the-Loop-Oberfläche in Streamlit, Zustands-Checkpointing in PostgreSQL und deterministischem Prompt-Sandboxing.',
    functions: [
      'Multi-Agenten-Orchestrierung mit LangGraph.',
      'Human-in-the-Loop-Prüfung über eine Streamlit-Oberfläche.',
      'Agentenzustand per Checkpoint in PostgreSQL (pgvector).',
      'Deterministisches Prompt-Sandboxing.',
      'Tracing und Evaluation mit LangSmith.',
    ],
    linkLabels: ['GitHub-Quellcode'],
  },
  {
    title: 'RAG-Pipeline-Microservice',
    type: 'Projekt',
    description:
      'Ein containerisierter Retrieval-Augmented-Generation-Microservice mit hybrider Suche und optimiertem Chunking, der die Antwortrelevanz um 12 % verbessert.',
    functions: [
      'Hybride Suche über einen FAISS-Vektorindex.',
      'Optimiertes Chunking für besseren Kontext.',
      'Betreibt DeepSeek-R1 8B mit CUDA-Beschleunigung.',
      'Als Docker-Microservice verpackt.',
      '+12 % Antwortrelevanz.',
    ],
    linkLabels: ['GitHub-Quellcode'],
  },
  {
    title: 'Walking-Isochrones (Geodaten München)',
    type: 'Projekt',
    description:
      'Ein lokales Geodaten-Analysetool, das die fußläufige Erreichbarkeit im Münchner Straßennetz in unter 20 Sekunden visualisiert.',
    functions: [
      'Lädt das Münchner Straßennetz mit OSMnx.',
      'Berechnet Fußweg-Isochronen mit GeoPandas.',
      'Erstellt Karten mit Matplotlib und Contextily-Basiskarten.',
      'Ergebnisse in unter 20 Sekunden auf einem lokalen Rechner.',
    ],
    linkLabels: ['GitHub-Quellcode'],
  },
  {
    title: 'BookWorm (.NET Full-Stack)',
    type: 'Projekt',
    description:
      'Eine Full-Stack-Webanwendung in C# und ASP.NET MVC mit Entity Framework für Dokumentenverwaltung, Benutzer-Authentifizierung, Lesen, Kommentieren und Lesezeichen.',
    functions: [
      'Dokumentenverwaltung.',
      'Benutzer-Authentifizierung.',
      'Lesen, Kommentieren und Lesezeichen setzen.',
      'Datenschicht auf Basis von Entity Framework und SQL.',
    ],
    linkLabels: ['GitHub-Quellcode'],
  },
  {
    title: 'Matrix-Template-Cpp',
    type: 'Projekt',
    description:
      'Eine generische C++17-Matrixbibliothek, die über Templates numerische und String-Typen unterstützt und Matrixberechnungen bis zu 30 % schneller ausführt als vergleichbare STL-Lösungen.',
    functions: [
      'Generischer Matrixtyp auf Basis von C++17-Templates.',
      'Unterstützt numerische und String-Elementtypen.',
      'Bis zu 30 % schneller als STL-Äquivalente.',
      'Gebaut mit CMake und Visual Studio.',
    ],
    linkLabels: ['GitHub-Quellcode'],
  },
];

export const thesisProjects = en.map((p, i) => {
  const { linkLabels, ...rest } = translations[i];
  return {
    ...p,
    ...rest,
    links: p.links.map((l, j) => ({ ...l, label: linkLabels[j] ?? l.label })),
  };
});
