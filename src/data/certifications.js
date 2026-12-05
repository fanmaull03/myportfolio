import bnspPage1 from '../assets/certifications/bnsp-junior-web-developer-page-1.jpg';
import bnspPage2 from '../assets/certifications/bnsp-junior-web-developer-page-2.jpg';

// Static certification data. Previously fetched from Supabase, but the
// free-tier project pauses after inactivity and breaks the live site —
// hardcoded here instead. To add/update/remove one, just edit this array.
//
// Ordered roughly most-to-least relevant for a dev portfolio: formal
// professional certification, then skill-relevant bootcamp courses,
// competitive achievement, leadership roles, then event/volunteer
// participation. Re-order freely if priorities change.
export const certifications = [
  {
    title: 'Sertifikasi BNSP — Pengembang Web Pratama (Junior Web Developer)',
    category: 'professional',
    color: '#60A5FA',
    image: bnspPage1,
    images: [bnspPage1, bnspPage2],
    driveUrl: 'https://drive.google.com/file/d/1r2alTJjgpBl02CoRiBJchTGQBwuue7QE/view?usp=sharing',
    desc: {
      id: 'Sertifikat kompetensi BNSP untuk bidang Pengembang Web dengan kualifikasi Pengembang Web Pratama (Junior Web Developer), diterbitkan pada 15 Oktober 2026 dan berlaku selama tiga tahun.',
      en: 'BNSP competency certificate in Web Development with the Junior Web Developer qualification, issued on 15 October 2026 and valid for three years.',
    },
  },
  {
    title: 'Prompt Engineering untuk Software Developer (Dicoding)',
    category: 'bootcamp',
    color: '#A78BFA',
    image: '/certifications/sertifikat_course_753_2594855_181125084802_page-0001.jpg',
    driveUrl: 'https://drive.google.com/file/d/1uW7RLQXnUqauGe0-Xy6z3ChjECm5LNos/view?usp=sharing',
    desc: {
      id: 'Meraih sertifikat kompetensi kelulusan dari Dicoding Indonesia untuk kelas "Prompt Engineering untuk Software Developer", mencakup teknik menyusun prompt yang efektif untuk mendukung workflow pengembangan software berbasis AI.',
      en: 'Earned a competency certificate from Dicoding Indonesia for the "Prompt Engineering for Software Developers" course, covering effective prompt-crafting techniques to support AI-assisted software development workflows.',
    },
  },
  {
    title: 'Pendanaan Program Mahasiswa Wirausaha (PMW)',
    category: 'achievement',
    color: '#F472B6',
    image: '/certifications/Lolos_Pendanaan_PMW.jpg',
    driveUrl: 'https://drive.google.com/file/d/1qqicC_jslP5jl2aBnjkc1jWkEskJMpqM/view?usp=sharing',
    desc: {
      id: 'Lolos pendanaan Program Mahasiswa Wirausaha Unsoed untuk proposal bisnis franchise makanan "Hot Pangsit Nyonyor", sebagai bentuk pengakuan atas inisiatif kewirausahaan mahasiswa Teknik Informatika.',
      en: 'Awarded funding under Unsoed’s Student Entrepreneurship Program (PMW) for the "Hot Pangsit Nyonyor" food franchise business proposal, recognizing entrepreneurial initiative among Informatics Engineering students.',
    },
  },
  {
    title: 'Belajar Dasar AI (Dicoding)',
    category: 'bootcamp',
    color: '#A78BFA',
    image: '/certifications/belajar-dasar-ai.jpg',
    driveUrl: 'https://drive.google.com/file/d/1B3XEBCKm--ETNol9ZMdtpx9TtH1m-5G3/view?usp=sharing',
    desc: {
      id: 'Meraih sertifikat kompetensi kelulusan dari Dicoding Indonesia untuk kelas "Belajar Dasar AI", mencakup pemahaman konsep fundamental kecerdasan buatan.',
      en: 'Earned a competency certificate from Dicoding Indonesia for the "AI Fundamentals" course, covering core concepts of artificial intelligence.',
    },
  },
  {
    title: 'Pengurus HMIF Unsoed 2023',
    category: 'organisasi',
    color: '#60A5FA',
    image: '/certifications/Sertifikat_Pengurus_Hmif.jpg',
    driveUrl: 'https://drive.google.com/file/d/1J02851Fdu1sJjVEMCFqM8IJ4U2Ojuz28/view?usp=sharing',
    desc: {
      id: 'Menjabat sebagai Staf Divisi Kreasi dan Usaha, Himpunan Mahasiswa Informatika (HMIF) Universitas Jenderal Soedirman periode 2023.',
      en: 'Served as Staff of the Creative and Business Division, Informatics Student Association (HMIF) at Universitas Jenderal Soedirman, 2023 term.',
    },
  },
  {
    title: 'Memulai Pemrograman dengan Python (Dicoding)',
    category: 'bootcamp',
    color: '#A78BFA',
    image: '/certifications/pemrograman-python.jpg',
    driveUrl: 'https://drive.google.com/file/d/1dFN9XfPzTHcSh0ghjShw4oQnRfOUi89u/view?usp=sharing',
    desc: {
      id: 'Meraih sertifikat kompetensi kelulusan dari Dicoding Indonesia untuk kelas "Memulai Pemrograman dengan Python", mencakup dasar logika dan sintaks pemrograman Python.',
      en: 'Earned a competency certificate from Dicoding Indonesia for the "Getting Started with Python Programming" course, covering programming logic and Python syntax fundamentals.',
    },
  },
  {
    title: 'Panitia Soedirman Technophoria',
    category: 'organisasi',
    color: '#60A5FA',
    image: '/certifications/Sertifikat_Panitia_Ketua_Divisi.jpg',
    driveUrl: 'https://drive.google.com/file/d/1rrUulUi1B-fJrzTpExbiXFJ2AAA_dO2V/view?usp=sharing',
    desc: {
      id: 'Berperan sebagai panitia dalam kegiatan Soedirman Technophoria yang diselenggarakan oleh Jurusan Informatika dan HMIF Unsoed di Purbalingga, November 2023.',
      en: 'Served as a committee member for Soedirman Technophoria, an event organized by the Informatics Department and HMIF Unsoed in Purbalingga, November 2023.',
    },
  },
  {
    title: 'Pengabdian Masyarakat, Informatika Mengajar',
    category: 'organisasi',
    color: '#60A5FA',
    image: '/certifications/Sertifikat_Pengabdian_masyarakat_MuhammadIfanSidiqM.png',
    driveUrl: 'https://drive.google.com/file/d/1H6XpYp5DQ7GR3Kz1DoFTj_j8gw096pFq/view?usp=sharing',
    desc: {
      id: 'Berpartisipasi sebagai anggota Divisi ATP dalam program Pengabdian Masyarakat (Informatika Mengajar) yang diselenggarakan HMIF Unsoed selama Agustus–September 2023.',
      en: 'Participated as a member of the ATP Division in the Community Service Program (“Informatika Mengajar” / Informatics Teaches), organized by HMIF Unsoed during August–September 2023.',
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
