// category is one of: 'organisasi' | 'bootcamp' | 'achievement' | 'professional'
export const certifications = [
  {
    title: 'BNSP Junior Web Developer Certification',
    category: 'professional',
    color: '#FBBF24',
    image: '/certificates/bnsp-junior-web-developer.png',
    desc: {
      id: 'Bagian dari proyek CinemaHub.',
      en: 'Part of the CinemaHub project.',
    },
  },
];

export const certFilters = [
  { key: 'all', labelKey: 'fCertAll' },
  { key: 'organisasi', labelKey: 'fCertOrg' },
  { key: 'bootcamp', labelKey: 'fCertBootcamp' },
  { key: 'achievement', labelKey: 'fCertAchievement' },
  { key: 'professional', labelKey: 'fCertProfessional' },
];
