// Static certification data. Previously fetched from Supabase, but the
// free-tier project pauses after inactivity and breaks the live site —
// hardcoded here instead. To add/update/remove one, just edit this array.
export const certifications = [
  {
    title: 'BNSP Junior Web Developer Certification',
    category: 'professional',
    color: '#FB923C',
    image: null,
    desc: {
      id: 'Diterbitkan oleh BNSP (Badan Nasional Sertifikasi Profesi). Bagian dari proyek CinemaHub.',
      en: 'Issued by BNSP (Badan Nasional Sertifikasi Profesi). Part of the CinemaHub project.',
    },
  },
];

// `type` column values must match these keys: 'organisasi' | 'bootcamp' |
// 'achievement' | 'professional'.
export const certFilters = [
  { key: 'all', labelKey: 'fCertAll' },
  { key: 'organisasi', labelKey: 'fCertOrg' },
  { key: 'bootcamp', labelKey: 'fCertBootcamp' },
  { key: 'achievement', labelKey: 'fCertAchievement' },
  { key: 'professional', labelKey: 'fCertProfessional' },
];
