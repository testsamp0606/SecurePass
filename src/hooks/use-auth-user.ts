'use client';

import { useUser, useFirestore, useMemoFirebase, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { type TeamMember } from '@/lib/data';

/**
 * A comprehensive hook that returns the authenticated user
 * and their associated role from the 'teamMembers' collection.
 */
export function useAuthUser() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();

  // Handle Prototype Mode user specifically
  const isMockUser = user?.uid === 'mock-admin';

  // We attempt to find the user's role in the teamMembers collection by their UID
  const memberRef = useMemoFirebase(() => {
    if (!firestore || !user || isMockUser) return null;
    return doc(firestore, 'teamMembers', user.uid);
  }, [firestore, user, isMockUser]);

  const { data: memberData, loading: memberLoading } = useDoc<TeamMember>(memberRef);

  // If mock user, they are always Admin. Otherwise, default to User role.
  const role = isMockUser ? 'Admin' : (memberData?.role || 'User');
  const isAdmin = role === 'Admin' || role === 'Manager';

  return {
    user,
    role,
    isAdmin,
    loading: authLoading || (!!user && !isMockUser && memberLoading),
  };
}
