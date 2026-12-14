import { publications as pubEn, certifications as certEn } from '../publications.js';

// Paper titles stay in English; only place/date and course descriptions are translated.
export const publications = pubEn.map((p) => ({
  ...p,
  place: 'Bologna, Italien',
  date: 'Oktober 2025',
}));

const certTitles = [
  'Integrationskurs — telc Deutsch B1 (Zertifikat Deutsch)',
];
export const certifications = certEn.map((c, i) => ({ ...c, title: certTitles[i] ?? c.title }));
