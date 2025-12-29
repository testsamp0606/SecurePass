import { Button } from '@/components/ui/button';
import { VaultCard } from '@/components/vault-card';
import { vaultItems } from '@/lib/data';
import { PlusCircle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Secure Vault
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Secret
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Items</CardTitle>
          <CardDescription>
            A complete list of all your saved secrets.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {vaultItems.map((item) => (
            <VaultCard key={item.id} item={item} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
