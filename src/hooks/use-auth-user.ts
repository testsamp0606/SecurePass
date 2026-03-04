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

  // We attempt to find the user's role in the teamMembers collection by their UID
  // Note: In a production app, you might use email or custom claims,
  // but for this MVP, we'll assume document IDs in teamMembers match UIDs or lookups are handled.
  const memberRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'teamMembers', user.uid);
  }, [firestore, user]);

  const { data: memberData, loading: memberLoading } = useDoc<TeamMember>(memberRef);

  // If no document exists for the user yet, they default to 'User' role
  // unless they are the first one or specifically designated.
  const role = memberData?.role || 'User';
  const isAdmin = role === 'Admin' || role === 'Manager';

  return {
    user,
    role,
    isAdmin,
    loading: authLoading || (!!user && memberLoading),
  };
}
