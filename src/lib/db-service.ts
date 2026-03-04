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

// Local mutable state for prototyping when Firebase is not connected
let localVault = [...vaultItems];
let localTeam = [...teamMembers];
let localAudit = [...auditLogs];

// Listener registries for local state fallback
const vaultListeners: ((items: VaultItem[]) => void)[] = [];
const teamListeners: ((members: TeamMember[]) => void)[] = [];
const auditListeners: ((logs: AuditLog[]) => void)[] = [];

const notifyVault = () => {
  const sorted = [...localVault].sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime());
  vaultListeners.forEach(cb => cb(sorted));
};
const notifyTeam = () => teamListeners.forEach(cb => cb([...localTeam]));
const notifyAudit = () => {
  const sorted = [...localAudit].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  auditListeners.forEach(cb => cb(sorted));
};

export const vaultService = {
  subscribeToItems: (callback: (items: VaultItem[]) => void) => {
    if (!db) {
      vaultListeners.push(callback);
      // Sort and send initial data
      const sorted = [...localVault].sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime());
      callback(sorted);
      return () => {
        const index = vaultListeners.indexOf(callback);
        if (index > -1) vaultListeners.splice(index, 1);
      };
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
      const filteredCallback = (items: VaultItem[]) => {
        callback(items.filter(item => item.type === category));
      };
      vaultListeners.push(filteredCallback);
      callback(localVault.filter(item => item.type === category).sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime()));
      return () => {
        const index = vaultListeners.indexOf(filteredCallback);
        if (index > -1) vaultListeners.splice(index, 1);
      };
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
      return localVault.find(item => item.id === id) || null;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as VaultItem;
    }
    return null;
  },

  addItem: async (item: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const lastModified = new Date().toISOString();
    if (!db) {
      const newItem: VaultItem = {
        ...item,
        id: Math.random().toString(36).substring(7),
        lastModified,
      };
      localVault.push(newItem);
      notifyVault();
      return { id: newItem.id };
    }
    const newItem = {
      ...item,
      lastModified,
    };
    return await addDoc(collection(db, VAULT_COLLECTION), newItem);
  },

  updateItem: async (id: string, item: Partial<VaultItem>) => {
    const lastModified = new Date().toISOString();
    if (!db) {
      localVault = localVault.map(i => i.id === id ? { ...i, ...item, lastModified } : i);
      notifyVault();
      return;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    return await updateDoc(docRef, {
      ...item,
      lastModified,
    });
  },

  deleteItem: async (id: string) => {
    if (!db) {
      localVault = localVault.filter(i => i.id !== id);
      notifyVault();
      return;
    }
    const docRef = doc(db, VAULT_COLLECTION, id);
    return await deleteDoc(docRef);
  }
};

export const teamService = {
  subscribeToMembers: (callback: (members: TeamMember[]) => void) => {
    if (!db) {
      teamListeners.push(callback);
      callback([...localTeam]);
      return () => {
        const index = teamListeners.indexOf(callback);
        if (index > -1) teamListeners.splice(index, 1);
      };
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
      localTeam = localTeam.map(m => m.id === id ? { ...m, role } : m);
      notifyTeam();
      return;
    }
    const docRef = doc(db, TEAM_COLLECTION, id);
    return await updateDoc(docRef, { role });
  }
};

export const auditService = {
  subscribeToLogs: (callback: (logs: AuditLog[]) => void) => {
    if (!db) {
      auditListeners.push(callback);
      callback([...localAudit].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      return () => {
        const index = auditListeners.indexOf(callback);
        if (index > -1) auditListeners.splice(index, 1);
      };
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
    if (!db) {
      localAudit.push({ ...log, id: Math.random().toString(36).substring(7) });
      notifyAudit();
      return;
    }
    return await addDoc(collection(db, AUDIT_COLLECTION), log);
  }
};