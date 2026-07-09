// Certification data now lives in Supabase (see hooks/usePortfolioData.js).
// `type` column values must match these keys: 'organisasi' | 'bootcamp' |
// 'achievement' | 'professional'.
export const certFilters = [
  { key: 'all', labelKey: 'fCertAll' },
  { key: 'organisasi', labelKey: 'fCertOrg' },
  { key: 'bootcamp', labelKey: 'fCertBootcamp' },
  { key: 'achievement', labelKey: 'fCertAchievement' },
  { key: 'professional', labelKey: 'fCertProfessional' },
];
