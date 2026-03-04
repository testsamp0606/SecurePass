import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  where, 
  orderBy,
  getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { VaultItem, TeamMember, AuditLog, vaultItems, teamMembers, auditLogs } from './data';

const VAULT_COLLECTION = 'vaultItems';
const TEAM_COLLECTION = 'teamMembers';
const AUDIT_COLLECTION = 'auditLogs';

export const vaultService = {
  subscribeToItems: (callback: (items: VaultItem[]) => void) => {
    if (!db) {
      console.warn('Firebase not configured. Falling back to local vault data.');
      callback(vaultItems);
      return () => {};
    }
    const q = query(collection(db, VAULT_COLLECTION), orderBy('lastModified', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as VaultItem[];
      callback(items);
    });
  },

  subscribeToItemsByCategory: (category: string, callback: (items: VaultItem[]) => void) => {
    if (!db) {
      console.warn('Firebase not configured. Falling back to local category data.');
      callback(vaultItems.filter(item => item.type === category));
      return () => {};
    }
    const q = query(
      collection(db, VAULT_COLLECTION), 
      where('type', '==', category),
      orderBy('lastModified', 'desc')
    );
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as VaultItem[];
      callback(items);
    });
  },

  getItem: async (id: string) => {
    if (!db) {
      return vaultItems.find(item => item.id === id) || null;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as VaultItem;
    }
    return null;
  },

  addItem: async (item: Omit<VaultItem, 'id' | 'lastModified'>) => {
    if (!db) {
      console.error('Cannot add item: Firebase not configured.');
      return;
    }
    const newItem = {
      ...item,
      lastModified: new Date().toISOString(),
    };
    return await addDoc(collection(db, VAULT_COLLECTION), newItem);
  },

  updateItem: async (id: string, item: Partial<VaultItem>) => {
    if (!db) {
      console.error('Cannot update item: Firebase not configured.');
      return;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    return await updateDoc(docRef, {
      ...item,
      lastModified: new Date().toISOString(),
    });
  },

  deleteItem: async (id: string) => {
    if (!db) {
      console.error('Cannot delete item: Firebase not configured.');
      return;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    return await deleteDoc(docRef);
  }
};

export const teamService = {
  subscribeToMembers: (callback: (members: TeamMember[]) => void) => {
    if (!db) {
      console.warn('Firebase not configured. Falling back to local team data.');
      callback(teamMembers);
      return () => {};
    }
    return onSnapshot(collection(db, TEAM_COLLECTION), (snapshot) => {
      const members = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as TeamMember[];
      callback(members);
    });
  },

  updateMemberRole: async (id: string, role: TeamMember['role']) => {
    if (!db) {
      console.error('Cannot update member role: Firebase not configured.');
      return;
    }
    const docRef = doc(db, TEAM_COLLECTION, id);
    return await updateDoc(docRef, { role });
  }
};

export const auditService = {
  subscribeToLogs: (callback: (logs: AuditLog[]) => void) => {
    if (!db) {
      console.warn('Firebase not configured. Falling back to local audit logs.');
      callback(auditLogs);
      return () => {};
    }
    const q = query(collection(db, AUDIT_COLLECTION), orderBy('date', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AuditLog[];
      callback(logs);
    });
  },

  addLog: async (log: Omit<AuditLog, 'id'>) => {
    if (!db) return;
    return await addDoc(collection(db, AUDIT_COLLECTION), log);
  }
};
