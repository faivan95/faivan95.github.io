import { activities as en } from '../activities.js';

const translations = {
  publication: {
    category: 'Veröffentlichung',
    items: [
      {
        name: 'Diamonds in the rough (AI4HGI @ ECAI 2025)',
        detail:
          'J. Geheeb, F. A. Ivan, D. Dyrda, M. Anschütz, G. Groh — „Diamonds in the rough: Transforming SPARCs of imagination into a game concept by leveraging medium sized LLMs.“ 1st Workshop on AI for Human-Game Interaction, Bologna, Italien, Oktober 2025.',
      },
    ],
  },
  certifications: {
    category: 'Zertifikate & Weiterbildung',
    items: [
      {
        name: 'BAMF-Integrationskurs',
        detail: 'Anderwerk München, 10/2025 – 05/2026 · telc Deutsch B1 (Zertifikat Deutsch).',
      },
      { name: 'NVIDIA', detail: 'Building RAG Agents with LLMs · Augmenting LLMs Using RAG.' },
      { name: 'Microsoft', detail: 'Architecture Recipes for AI-Powered Applications.' },
      {
        name: 'JetBrains & AWS',
        detail: 'Launch Your First Full-Stack App on AWS (Docker, ECS, Microservices).',
      },
    ],
  },
};

export const activities = en.map((a) => ({ ...a, ...translations[a.id] }));
