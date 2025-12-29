export type VaultItem = {
  id: string;
  type: 'Password' | 'Secure Note' | 'Database' | 'API Key' | 'Credit Card';
  name: string;
  user: string;
  lastModified: string;
  icon: string;
  strength?: 'Weak' | 'Fair' | 'Good' | 'Strong';
};

export const vaultItems: VaultItem[] = [
  { id: '1', type: 'Password', name: 'Acme Corp Login', user: 'john.doe@email.com', lastModified: '2 days ago', icon: 'KeyRound', strength: 'Strong' },
  { id: '2', type: 'API Key', name: 'Stripe Production Key', user: 'shared-engineering', lastModified: '5 hours ago', icon: 'Code' },
  { id: '3', type: 'Secure Note', name: 'Server SSH Credentials', user: 'jane.doe@email.com', lastModified: '1 week ago', icon: 'FileText' },
  { id: '4', type: 'Database', name: 'Production DB Connection', user: 'shared-devops', lastModified: '3 months ago', icon: 'Database' },
  { id: '5', type: 'Credit Card', name: 'Corp Amex **** 1005', user: 'john.doe@email.com', lastModified: '1 month ago', icon: 'CreditCard' },
  { id: '6', type: 'Password', name: 'GitHub Account', user: 'jane.doe@email.com', lastModified: '1 day ago', icon: 'KeyRound', strength: 'Weak' },
  { id: '7', type: 'API Key', name: 'Google Maps API Key', user: 'shared-marketing', lastModified: '6 days ago', icon: 'Code' },
  { id: '8', type: 'Password', name: 'Internal Wiki', user: 'john.doe@email.com', lastModified: '2 weeks ago', icon: 'KeyRound', strength: 'Fair' },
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
