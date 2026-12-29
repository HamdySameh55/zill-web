export type Role = 'caregiver' | 'admin';

export interface ActivityRecord {
  activity: string;
  date: string;
  time: string;
}

export interface AlertRecord {
  id: string;
  title: string;
  date: string;
  time: string;
}

export interface Caregiver {
  name: string;
  email: string;
  created: string;
}

export const ACTIVITY_ROWS: ActivityRecord[] = [
  { activity: 'Walking', date: '27 Dec 2026', time: '10:42:14 AM' },
  { activity: 'Sitting', date: '27 Dec 2026', time: '10:36:05 AM' },
  { activity: 'Standing', date: '27 Dec 2026', time: '10:31:44 AM' },
  { activity: 'Walking', date: '27 Dec 2026', time: '10:24:10 AM' },
  { activity: 'Lying down', date: '27 Dec 2026', time: '10:15:52 AM' },
  { activity: 'Sitting', date: '27 Dec 2026', time: '09:58:30 AM' },
  { activity: 'Standing', date: '27 Dec 2026', time: '09:50:12 AM' },
  { activity: 'Walking', date: '27 Dec 2026', time: '09:41:07 AM' },
  { activity: 'Sitting', date: '27 Dec 2026', time: '09:30:00 AM' },
  { activity: 'Lying down', date: '27 Dec 2026', time: '09:12:40 AM' },
];

export const SUPPORTED_ACTIVITIES = ['Walking', 'Sitting', 'Standing', 'Lying down'];

export const ALERT_ROWS: AlertRecord[] = [
  { id: 'ALT-2026-0042', title: 'Fall detected', date: '27 Dec 2026', time: '10:42:18 AM' },
  { id: 'ALT-2026-0035', title: 'Fall detected', date: '25 Dec 2026', time: '08:14:22 PM' },
  { id: 'ALT-2026-0028', title: 'Fall detected', date: '21 Dec 2026', time: '06:47:03 AM' },
  { id: 'ALT-2026-0021', title: 'Fall detected', date: '18 Dec 2026', time: '11:03:51 AM' },
  { id: 'ALT-2026-0014', title: 'Fall detected', date: '14 Dec 2026', time: '07:26:39 AM' },
  { id: 'ALT-2026-0007', title: 'Fall detected', date: '09 Dec 2026', time: '09:58:12 PM' },
];

export const CAREGIVERS: Caregiver[] = [
  { name: 'Mona Hassan', email: 'mona.hassan@zill.care', created: '24 Dec 2026' },
  { name: 'Karim Adel', email: 'karim.adel@zill.care', created: '18 Dec 2026' },
  { name: 'Nourhan Sami', email: 'nourhan.sami@zill.care', created: '11 Dec 2026' },
  { name: 'Youssef Tarek', email: 'youssef.tarek@zill.care', created: '03 Dec 2026' },
  { name: 'Laila Mahmoud', email: 'laila.mahmoud@zill.care', created: '27 Nov 2026' },
  { name: 'Sara Mansour', email: 'sara.mansour@zill.care', created: '15 Nov 2026' },
];

export const NEW_CAREGIVER: Caregiver = {
  name: 'Hana Mostafa',
  email: 'hana.mostafa@zill.care',
  created: '27 Dec 2026',
};

export const USERS: Record<Role, { initials: string; name: string; role: string }> = {
  caregiver: { initials: 'SM', name: 'Sara Mansour', role: 'Caregiver' },
  admin: { initials: 'OK', name: 'Omar Khaled', role: 'Administrator' },
};

export const ALERT_INFO = [
  ['Alert ID', 'ALT-2026-0042'],
  ['Timestamp', '27 December 2026  ·  10:42:18 AM'],
  ['Activity before fall', 'Walking'],
  ['Detection source', 'Wi-Fi CSI sensor  ·  ESP32 edge node'],
  ['Browser notification', 'Delivered  ·  10:42:19 AM'],
  ['Stored record', 'Saved to safety alert history'],
] as const;

export const PRIVACY_CHECKS = [
  'No camera used',
  'No images captured',
  'No video recorded or stored',
  'Only CSI features + timestamp stored',
];

export function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
