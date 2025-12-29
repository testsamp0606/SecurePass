'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { VaultCard } from '@/components/vault-card';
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

export default function DashboardPage() {
  const [items, setItems] = useState<VaultItem[]>(vaultItems);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const personalVaultItems = items.filter(item => 
    ['Gmail', 'Facebook', 'Twitter', 'Amazon Prime', 'Netflix', 'Spotify'].includes(item.name)
  );

  const handleAddCredential = (newItem: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const newCredential: VaultItem = {
      ...newItem,
      id: (items.length + 1).toString(),
      lastModified: 'Just now',
    };
    setItems(prevItems => [newCredential, ...prevItems]);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Personal Vault
        </h1>
        <Button onClick={() => setIsDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Credential
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>My Credentials</CardTitle>
          <CardDescription>
            Your saved logins and credentials for personal accounts.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {personalVaultItems.map((item) => (
            <VaultCard key={item.id} item={item} />
          ))}
        </CardContent>
      </Card>
      <NewCredentialDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddCredential={handleAddCredential}
      />
    </div>
  );
}
