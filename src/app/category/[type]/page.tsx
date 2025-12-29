'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { vaultItems, type VaultItem } from '@/lib/data';
import { PlusCircle } from 'lucide-react';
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

export default function CategoryPage() {
  const [items, setItems] = useState<VaultItem[]>(vaultItems);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const params = useParams();
  const type = decodeURIComponent(params.type as string) as VaultItem['type'];

  const filteredItems = items.filter(
    (item) => item.type === type
  );
  
  const [dialogDefaultType, setDialogDefaultType] = useState<VaultItem['type'] | undefined>(type);


  const handleAddCredential = (newItem: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const newCredential: VaultItem = {
      ...newItem,
      id: (items.length + 1).toString(),
      lastModified: 'Just now',
    };
    setItems(prevItems => [newCredential, ...prevItems]);
  };
  
  const handleUpdateCredential = (updatedItem: VaultItem) => {
    setItems(prevItems => prevItems.map(item => item.id === updatedItem.id ? { ...item, ...updatedItem, lastModified: 'Just now' } : item));
  };

  const handleOpenDialog = (dialogType?: VaultItem['type']) => {
    setDialogDefaultType(dialogType || type);
    setIsDialogOpen(true);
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
          {filteredItems.length > 0 ? (
            <GroupedVaultCard items={filteredItems} onAddAnother={handleOpenDialog} />
          ) : (
            <p className="text-muted-foreground">No items found in this category.</p>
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
