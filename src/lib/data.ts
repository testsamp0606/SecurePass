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
  dbPort?: number;
  dbServiceId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
};

export const vaultItems: VaultItem[] = [
  { id: '1', type: 'Password', name: 'Gmail', user: 'john.doe@gmail.com', lastModified: '2024-07-27T10:30:00Z', icon: 'Mail', strength: 'Strong', password: 'password123' },
  { id: '2', type: 'Password', name: 'Facebook', user: 'john.doe', lastModified: '2024-07-29T14:00:00Z', icon: 'Facebook', strength: 'Good', password: 'password123' },
  { id: '3', type: 'Password', name: 'Twitter', user: '@johndoe', lastModified: '2024-07-22T08:00:00Z', icon: 'Twitter', strength: 'Fair', password: 'password123' },
  { id: '4', type: 'Password', name: 'Amazon Prime', user: 'john.doe@email.com', lastModified: '2024-04-29T12:00:00Z', icon: 'ShoppingCart', strength: 'Strong', password: 'password123' },
  { id: '5', type: 'Credit Card', name: 'Personal Visa', user: 'John Doe', lastModified: '2024-06-29T11:00:00Z', icon: 'CreditCard', cardNumber: '************4242', cardExpiry: '12/26', cardCvv: '123' },
  { id: '6', type: 'Password', name: 'Netflix', user: 'john.doe@email.com', lastModified: '2024-07-28T18:45:00Z', icon: 'Clapperboard', strength: 'Weak', password: 'password123' },
  { id: '7', type: 'API Key', name: 'Personal Project API', user: 'john.doe', lastModified: '2024-07-23T09:15:00Z', icon: 'Code', apiKey: 'sk_live_...xyz' },
  { id: '8', type: 'Password', name: 'Spotify', user: 'johndoe123', lastModified: '2024-07-15T20:00:00Z', icon: 'Music', strength: 'Good', password: 'password123' },
  { id: '9', type: 'Secure Note', name: 'Server SSH Credentials', user: '', note: 'Private key for personal server access...', lastModified: '2024-07-25T14:20:00Z', icon: 'FileText' },
  { id: '10', type: 'Database', name: 'Staging DB', user: 'staging_user', dbHost: 'staging.db.example.com', dbPort: 5432, dbServiceId: 'bxd-123-ax', password: 'dbPassword123', lastModified: '2024-07-20T17:00:00Z', icon: 'Database', strength: 'Strong' },
  { id: '11', type: 'API Key', name: 'OpenAI API Key', user: 'Personal', apiKey: 'sk-proj-...1234', lastModified: '2024-07-26T11:00:00Z', icon: 'Cloud' },
  { id: '12', type: 'Credit Card', name: 'Business Amex', user: 'John Doe', lastModified: '2024-05-10T10:00:00Z', icon: 'CreditCard', cardNumber: '************1005', cardExpiry: '09/25', cardCvv: '456' },
  { id: '13', type: 'Secret File', name: 'Passport Scan', user: 'passport_scan.pdf', lastModified: '2024-07-18T13:00:00Z', icon: 'File' },
  { id: '14', type: 'Password', name: 'Gmail', user: 'john.doe@work.com', lastModified: '2024-07-29T11:00:00Z', icon: 'Building', strength: 'Strong', password: 'workPassword' },
  { id: '15', type: 'Password', name: 'Netflix', user: 'jane.doe@email.com', lastModified: '2024-07-29T18:46:00Z', icon: 'Clapperboard', strength: 'Good', password: 'anotherPassword' },
  { id: '16', type: 'API Key', name: 'OpenAI API Key', user: 'Work Team', apiKey: 'sk-proj-...5678', lastModified: '2024-07-28T12:00:00Z', icon: 'Cloud' },
];

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User' | 'Read-only';
  avatarUrl: string;
};

export const teamMembers: TeamMember[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@email.com', role: 'Admin', avatarUrl: 'https://picsum.photos/seed/user1/40/40' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@email.com', role: 'Manager', avatarUrl: 'https://picsum.photos/seed/user2/40/40' },
  { id: '3', name: 'Peter Jones', email: 'peter.jones@email.com', role: 'User', avatarUrl: 'https://picsum.photos/seed/user3/40/40' },
  { id: '4', name: 'Mary Johnson', email: 'mary.johnson@email.com', role: 'User', avatarUrl: 'https://picsum.photos/seed/user4/40/40' },
  { id: '5', name: 'David Williams', email: 'david.williams@email.com', role: 'Read-only', avatarUrl: 'https://picsum.photos/seed/user5/40/40' },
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
