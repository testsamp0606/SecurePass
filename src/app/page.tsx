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
  const personalVaultItems = vaultItems.filter(item => 
    ['Gmail', 'Facebook', 'Twitter', 'Amazon Prime', 'Netflix', 'Spotify'].includes(item.name)
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Personal Vault
        </h1>
        <Button>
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
    </div>
  );
}
