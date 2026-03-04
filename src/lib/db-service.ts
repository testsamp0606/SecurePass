/**
 * DEPRECATED: Use the direct Firestore hooks (useCollection, useDoc) 
 * or the firestore instance from useFirestore() for mutations.
 * This service is kept for backward compatibility with existing mock logic.
 */
import { vaultItems, teamMembers, auditLogs } from './data';

export const vaultService = {
  addItem: async (item: any) => console.log('Mock add item:', item),
  updateItem: async (id: string, item: any) => console.log('Mock update item:', id, item),
  deleteItem: async (id: string) => console.log('Mock delete item:', id),
};

export const teamService = {
  updateMemberRole: async (id: string, role: any) => console.log('Mock update role:', id, role),
};

export const auditService = {
  addLog: async (log: any) => console.log('Mock add log:', log),
};
