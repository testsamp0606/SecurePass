'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { type VaultItem, vaultItems as mockItems } from '@/lib/data';
import { PlusCircle, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { NewCredentialDialog } from '@/components/new-credential-dialog';
import { useParams } from 'next/navigation';
import { GroupedVaultCard } from '@/components/grouped-vault-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, updateDoc, addDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function CategoryPage() {
  const params = useParams();
  const { toast } = useToast();
  const firestore = useFirestore();
  const type = decodeURIComponent(params.type as string) as VaultItem['type'];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogDefaultType, setDialogDefaultType] = useState<VaultItem['type'] | undefined>(type);

  // Firestore Data Fetching
  const categoryQuery = useMemoFirebase(() => {
    if (!firestore || !type) return null;
    return query(collection(firestore, 'vaultItems'), where('type', '==', type));
  }, [firestore, type]);

  const { data: dbItems, loading } = useCollection<VaultItem>(categoryQuery);
  
  // Fallback to mock data if not connected
  const items = firestore ? dbItems : mockItems.filter(i => i.type === type);

  const handleAddCredential = async (newItem: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const lastModified = new Date().toISOString();
    if (!firestore) {
      toast({ title: 'Simulated Add', description: 'Item added locally in Prototype Mode.' });
      return;
    }
    
    addDoc(collection(firestore, 'vaultItems'), { ...newItem, lastModified })
      .then(() => toast({ title: 'Success', description: 'Item added to vault.' }))
      .catch((e) => console.error('Add failed:', e));
  };
  
  const handleUpdateCredential = async (updatedItem: VaultItem) => {
    const lastModified = new Date().toISOString();
    if (!firestore) {
      toast({ title: 'Simulated Update', description: 'Changes would be saved to Firestore.' });
      return;
    }
    const { id, ...data } = updatedItem;
    updateDoc(doc(firestore, 'vaultItems', id), { ...data, lastModified });
  };

  const handleOpenDialog = (dialogType?: VaultItem['type']) => {
    setDialogDefaultType(dialogType || type);
    setIsDialogOpen(true);
  }

  if (firestore && loading && dbItems.length === 0) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {type}
        </h1>
        <Button onClick={() => handleOpenDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New {type}
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>My {type}s</CardTitle>
          <CardDescription>
            Your saved credentials for the category: {type}.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {items.length > 0 ? (
            <GroupedVaultCard items={items} onAddAnother={handleOpenDialog} />
          ) : (
            <p className="text-muted-foreground text-center py-8">No items found in this category.</p>
          )}
        </CardContent>
      </Card>
      <NewCredentialDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddCredential={handleAddCredential}
        onUpdateCredential={handleUpdateCredential}
        defaultType={dialogDefaultType}
      />
    </div>
  );
}
