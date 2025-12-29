import {
  KeyRound,
  FileText,
  Database,
  Code,
  CreditCard,
  Mail,
  Facebook,
  Twitter,
  ShoppingCart,
  Clapperboard,
  Music,
  ShieldAlert,
  type LucideIcon,
  Globe,
  GitBranch,
  Building,
  Server,
  Cloud,
  File,
} from 'lucide-react';

export const iconMap: { [key: string]: LucideIcon } = {
  KeyRound,
  FileText,
  Database,
  Code,
  CreditCard,
  Mail,
  Facebook,
  Twitter,
  ShoppingCart,
  Clapperboard,
  Music,
  ShieldAlert,
  Globe,
  GitBranch,
  Building,
  Server,
  Cloud,
  File,
};

export type VaultItem = {
  id: string;
  type: 'Password' | 'Secure Note' | 'Database' | 'API Key' | 'Credit Card' | 'Secret File';
  name: string;
  user: string;
  lastModified: string;
  icon: keyof typeof iconMap;
  strength?: 'Weak' | 'Fair' | 'Good' | 'Strong';
  password?: string;
  note?: string;
  apiKey?: string;
  dbHost?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
};

export const vaultItems: VaultItem[] = [
  { id: '1', type: 'Password', name: 'Gmail', user: 'john.doe@gmail.com', lastModified: '2 days ago', icon: 'Mail', strength: 'Strong' },
  { id: '2', type: 'Password', name: 'Facebook', user: 'john.doe', lastModified: '5 hours ago', icon: 'Facebook', strength: 'Good' },
  { id: '3', type: 'Password', name: 'Twitter', user: '@johndoe', lastModified: '1 week ago', icon: 'Twitter', strength: 'Fair' },
  { id: '4', type: 'Password', name: 'Amazon Prime', user: 'john.doe@email.com', lastModified: '3 months ago', icon: 'ShoppingCart', strength: 'Strong' },
  { id: '5', type: 'Credit Card', name: 'Personal Visa', user: 'John Doe', lastModified: '1 month ago', icon: 'CreditCard', cardNumber: '************4242' },
  { id: '6', type: 'Password', name: 'Netflix', user: 'john.doe@email.com', lastModified: '1 day ago', icon: 'Clapperboard', strength: 'Weak' },
  { id: '7', type: 'API Key', name: 'Personal Project API', user: 'john.doe', lastModified: '6 days ago', icon: 'Code', apiKey: 'sk_live_...xyz' },
  { id: '8', type: 'Password', name: 'Spotify', user: 'johndoe123', lastModified: '2 weeks ago', icon: 'Music', strength: 'Good' },
];

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User';
  avatarUrl: string;
};

export const teamMembers: TeamMember[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@email.com', role: 'Admin', avatarUrl: 'https://picsum.photos/seed/user1/40/40' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@email.com', role: 'Manager', avatarUrl: 'https://picsum.photos/seed/user2/40/40' },
  { id: '3', name: 'Peter Jones', email: 'peter.jones@email.com', role: 'User', avatarUrl: 'https://picsum.photos/seed/user3/40/40' },
  { id: '4', name: 'Mary Johnson', email: 'mary.johnson@email.com', role: 'User', avatarUrl: 'https://picsum.photos/seed/user4/40/40' },
  { id: '5', name: 'David Williams', email: 'david.williams@email.com', role: 'User', avatarUrl: 'https://picsum.photos/seed/user5/40/40' },
];

export type AuditLog = {
  id: string;
  user: string;
  avatarUrl: string;
  action: string;
  details: string;
  date: string;
  ip: string;
};

export const auditLogs: AuditLog[] = [
  { id: '1', user: 'John Doe', avatarUrl: 'https://picsum.photos/seed/user1/40/40', action: 'Viewed Secret', details: 'Stripe Production Key', date: '2024-07-29 10:00:15 UTC', ip: '192.168.1.101' },
  { id: '2', user: 'Jane Smith', avatarUrl: 'https://picsum.photos/seed/user2/40/40', action: 'Invited User', details: 'mary.johnson@email.com to Engineering', date: '2024-07-29 09:45:30 UTC', ip: '203.0.113.25' },
  { id: '3', user: 'John Doe', avatarUrl: 'https://picsum.photos/seed/user1/40/40', action: 'Updated Secret', details: 'Acme Corp Login', date: '2024-07-28 15:20:00 UTC', ip: '192.168.1.101' },
  { id: '4', user: 'Peter Jones', avatarUrl: 'https://picsum.photos/seed/user3/40/40', action: 'Viewed Secret', details: 'Internal Wiki', date: '2024-07-28 11:10:05 UTC', ip: '198.51.100.12' },
  { id: '5', user: 'System', avatarUrl: '/shield-icon.svg', action: 'Breach Alert', details: 'GitHub Account may be compromised', date: '2024-07-27 22:00:00 UTC', ip: 'N/A' },
  { id: '6', user: 'Jane Smith', avatarUrl: 'https://picsum.photos/seed/user2/40/40', action: 'Created Secret', details: 'Google Maps API Key', date: '2024-07-27 18:05:45 UTC', ip: '203.0.113.25' },
];
