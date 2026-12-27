const envContactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const envPrivacyEmail = import.meta.env.VITE_PRIVACY_EMAIL?.trim();

// Active canonical fallback stays limanexsoftware@outlook.com until domain mailboxes are verified.
export const STUDIO_EMAIL = envContactEmail || 'limanexsoftware@outlook.com';
export const PRIVACY_EMAIL = envPrivacyEmail || STUDIO_EMAIL;
export const VITACASE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.limanex.vitacase';
export const MEOWOIRS_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.limanex.meowoirs';
export const PLAY_TRADEMARK_NOTICE =
  'Google Play and the Google Play logo are trademarks of Google LLC.';

export interface VaultDocument {
  id: string;
  filename: string;
  category: string;
  date: string;
  size: string;
  note: string;
}

export const VITACASE_DOCS: VaultDocument[] = [
  {
    id: 'blood-test',
    filename: 'Blood_Test_Oct2026.pdf',
    category: 'Lab PDF',
    date: 'Oct 14, 2026',
    size: '1.4 MB',
    note: 'Complete metabolic panel stored in original PDF format — no OCR extraction.',
  },
  {
    id: 'cardiology',
    filename: 'Cardiology_Echo_Sep2026.pdf',
    category: 'Clinic report',
    date: 'Sep 28, 2026',
    size: '2.1 MB',
    note: 'Encrypted locally via Android Keystore AES-256-GCM before disk write.',
  },
  {
    id: 'prescription',
    filename: 'Prescription_Autumn.pdf',
    category: 'Prescription',
    date: 'Sep 10, 2026',
    size: '420 KB',
    note: 'Original prescription sheet kept offline for clinic visits.',
  },
  {
    id: 'dental',
    filename: 'Dental_Xray_Summary.pdf',
    category: 'Imaging',
    date: 'Aug 19, 2026',
    size: '680 KB',
    note: 'Archived inside protected app sandbox with zero cloud sync.',
  },
];

export interface MedicationSchedule {
  id: string;
  name: string;
  dose: string;
  stock: string;
  time: string;
  initialTaken: boolean;
}

export const VITACASE_REMINDERS: MedicationSchedule[] = [
  {
    id: 'levo',
    name: 'Levothyroxine · 50 mcg',
    dose: 'Before breakfast',
    stock: '42 tablets left',
    time: '08:00',
    initialTaken: true,
  },
  {
    id: 'iron',
    name: 'Iron Bisglycinate · 25 mg',
    dose: 'Midday',
    stock: '28 capsules left',
    time: '13:00',
    initialTaken: true,
  },
  {
    id: 'vitd',
    name: 'Vitamin D3 · 2000 IU',
    dose: 'With dinner',
    stock: '24 capsules left',
    time: '20:00',
    initialTaken: false,
  },
];

export interface SavedDoctor {
  id: string;
  name: string;
  specialty: string;
  clinic: string;
  phone: string;
}

export const VITACASE_DOCTORS: SavedDoctor[] = [
  {
    id: 'kaya',
    name: 'Dr. Selin Kaya',
    specialty: 'Internal Medicine',
    clinic: 'Memorial Clinic · Room 304',
    phone: '+90 212 555 0142',
  },
  {
    id: 'aydin',
    name: 'Dr. Emre Aydın',
    specialty: 'Cardiology',
    clinic: 'City Medical Center · Floor 2',
    phone: '+90 212 555 0189',
  },
  {
    id: 'arslan',
    name: 'Dr. Deniz Arslan',
    specialty: 'Family Medicine',
    clinic: 'Kadıköy Health Hub',
    phone: '+90 216 555 0114',
  },
];

export const VITACASE_SECURITY = [
  { label: 'Vault cipher', detail: 'Hardware Keystore', value: 'AES-256-GCM' },
  { label: '6-digit PIN lock', detail: 'Optional', value: 'Enabled' },
  { label: 'Biometric unlock', detail: 'OS local_auth', value: 'Enabled' },
  { label: 'Blood type', detail: 'Emergency card', value: 'A Rh+' },
];

export const MEOWOIRS_GALLERY = [
  {
    id: 'street',
    tabLabel: 'Street profiles',
    title: 'Track neighborhood cats alongside pets at home',
    description:
      'Separate tags let you keep memories for friendly street cats in your neighborhood without mixing them into your indoor cat’s timeline.',
    src: '/assets/meowoirs_1.webp',
    alt: 'Tabby cat resting on sunny stone steps beside terracotta planters',
    width: 896,
    height: 1200,
  },
  {
    id: 'home',
    tabLabel: 'Home naps',
    title: 'Pair a snapshot with how you both felt',
    description:
      'Attach informal mood notes like Sleepy, Calm, Curious, or Playful alongside photos selected safely with Android Photo Picker.',
    src: '/assets/meowoirs_2.webp',
    alt: 'Meowoirs emotional mood reflections and daily cat story frame',
    width: 1200,
    height: 900,
  },
  {
    id: 'reflections',
    tabLabel: 'Quiet reflections',
    title: 'A calm archive you keep locally',
    description:
      'Entries stay privately on your own device with no cloud sync required, keeping photos and stories under your control by default.',
    src: '/assets/meowoirs_3.webp',
    alt: 'Meowoirs offline cat journal entry with sunlit portrait',
    width: 896,
    height: 1200,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Apps', href: '/apps' },
  { label: 'Games', href: '/games' },
  { label: 'AI', href: '/ai' },
  { label: 'Legal', href: '/privacy' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Legal center', href: '/privacy' },
  { label: 'Website privacy & KVKK', href: '/website-privacy' },
  { label: 'Website terms', href: '/terms' },
  { label: 'Legal notice / Künye', href: '/legal-notice' },
  { label: 'Cookie notice', href: '/cookies' },
  { label: 'VitaCase legal hub', href: '/legal/vitacase' },
  { label: 'VitaCase privacy', href: '/privacy/vitacase' },
  { label: 'VitaCase KVKK (TR)', href: '/kvkk/vitacase' },
  { label: 'Meowoirs privacy', href: '/privacy/meowoirs' },
  { label: 'Meowoirs GDPR', href: '/gdpr/meowoirs' },
  { label: 'Meowoirs KVKK (TR)', href: '/kvkk/meowoirs' },
  { label: 'Meowoirs terms', href: '/terms/meowoirs' },
  { label: 'Meowoirs disclaimer', href: '/disclaimer/meowoirs' },
  { label: 'Data deletion', href: '/delete-account' },
  { label: 'Support', href: '/support' },
] as const;
