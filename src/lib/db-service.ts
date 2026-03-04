/**
 * DB Service for handling vault operations.
 * Updated to support both Firestore and Prototype Mode fallback.
 */
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  onSnapshot, 
  query, 
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { vaultItems } from './data';

// Initialize services for the utility functions
const { firestore: db } = typeof window !== 'undefined' ? initializeFirebase() : { firestore: null };

export const vaultService = {
  addItem: async (item: any) => {
    if (db) {
      return addDoc(collection(db, 'vaultItems'), { 
        ...item, 
        lastModified: new Date().toISOString() 
      });
    }
    console.log('Mock add item:', item);
  },
  
  updateItem: async (id: string, item: any) => {
    if (db) {
      return updateDoc(doc(db, 'vaultItems', id), { 
        ...item, 
        lastModified: new Date().toISOString() 
      });
    }
    console.log('Mock update item:', id, item);
  },
  
  deleteItem: async (id: string) => {
    if (db) {
      return deleteDoc(doc(db, 'vaultItems', id));
    }
    console.log('Mock delete item:', id);
  },
  
  getItem: async (id: string) => {
    if (db) {
      const snap = await getDoc(doc(db, 'vaultItems', id));
      return snap.exists() ? { id: snap.id, ...snap.data() } : null;
    }
    return vaultItems.find(i => i.id === id) || null;
  },
  
  subscribeToItemsByCategory: (type: string, callback: (items: any[]) => void) => {
    if (db) {
      const q = query(collection(db, 'vaultItems'), where('type', '==', type));
      return onSnapshot(q, (snap) => {
        callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
    }
    // Mock subscription
    callback(vaultItems.filter(i => i.type === type));
    return () => {};
  }
};

export const teamService = {
  updateMemberRole: async (id: string, role: any) => {
    if (db) {
      return updateDoc(doc(db, 'teamMembers', id), { role });
    }
    console.log('Mock update role:', id, role);
  },
};

export const auditService = {
  addLog: async (log: any) => {
    if (db) {
      return addDoc(collection(db, 'auditLogs'), { ...log, date: new Date().toISOString() });
    }
    console.log('Mock add log:', log);
  },
};
