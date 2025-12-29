import { Button } from '@/components/ui/button';
import { VaultCard } from '@/components/vault-card';
import { vaultItems } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Secure Vault
        </h1>
        <Button variant="outline">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Secret
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vaultItems.map((item) => (
          <VaultCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
