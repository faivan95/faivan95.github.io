import { personal, languages, highlights } from '../data/personal.js';
import { skillCategories } from '../data/skills.js';
import { experience } from '../data/experience.js';
import { education } from '../data/education.js';
import { publications, certifications } from '../data/publications.js';
import { thesisProjects } from '../data/thesisProjects.js';

import {
  personal as personalDe,
  languages as languagesDe,
  highlights as highlightsDe,
  skillCategories as skillCategoriesDe,
} from '../data/de/profile.js';
import { experience as experienceDe } from '../data/de/experience.js';
import { education as educationDe } from '../data/de/education.js';
import {
  publications as publicationsDe,
  certifications as certificationsDe,
} from '../data/de/publications.js';
import { thesisProjects as thesisProjectsDe } from '../data/de/thesisProjects.js';

export const content = {
  en: {
    personal, languages, highlights, skillCategories, experience, education,
    publications, certifications, thesisProjects,
  },
  de: {
    personal: personalDe,
    languages: languagesDe,
    highlights: highlightsDe,
    skillCategories: skillCategoriesDe,
    experience: experienceDe,
    education: educationDe,
    publications: publicationsDe,
    certifications: certificationsDe,
    thesisProjects: thesisProjectsDe,
  },
};
