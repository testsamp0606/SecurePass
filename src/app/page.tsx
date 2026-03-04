'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { type VaultItem, vaultItems as mockItems } from '@/lib/data';
import { PlusCircle, Shield, KeyRound, AlertTriangle, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { NewCredentialDialog } from '@/components/new-credential-dialog';
import { Bar, BarChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { GroupedVaultCard } from '@/components/grouped-vault-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const vaultQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'vaultItems');
  }, [firestore]);

  const { data: dbItems, loading } = useCollection<VaultItem>(vaultQuery);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogDefaultType, setDialogDefaultType] = useState<VaultItem['type'] | undefined>(undefined);

  // Fallback to mock data if not connected or loading
  const items = firestore ? dbItems : mockItems;

  const totalItems = items.length;
  const weakPasswords = items.filter(item => item.strength === 'Weak').length;
  const sharedItems = items.filter(item => item.user?.includes('Team') || item.user?.includes('Work')).length;

  const recentItems = [...items]
    .sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime())
    .slice(0, 5);

  const chartData = [
    { strength: 'Weak', count: items.filter(item => item.strength === 'Weak').length, fill: 'hsl(var(--destructive))' },
    { strength: 'Fair', count: items.filter(item => item.strength === 'Fair').length, fill: 'hsl(var(--primary) / 0.7)' },
    { strength: 'Good', count: items.filter(item => item.strength === 'Good').length, fill: 'hsl(var(--primary) / 0.5)' },
    { strength: 'Strong', count: items.filter(item => item.strength === 'Strong').length, fill: 'hsl(var(--primary))' },
  ];

  const chartConfig = {
    count: { label: 'Count' },
  };

  const handleAddCredential = async (newItem: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const lastModified = new Date().toISOString();
    if (!firestore) {
      toast({ title: 'Simulated Add', description: 'Item added locally for preview.' });
      return;
    }
    
    addDoc(collection(firestore, 'vaultItems'), { ...newItem, lastModified })
      .then(() => toast({ title: 'Success', description: 'Item saved to vault.' }))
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

  const handleOpenDialog = (type?: VaultItem['type']) => {
    setDialogDefaultType(type || 'Password');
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
          Dashboard
        </h1>
        <Button onClick={() => handleOpenDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Credential
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems}</div>
            <p className="text-xs text-muted-foreground">items in your vault</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weak Passwords</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weakPasswords}</div>
            <p className="text-xs text-muted-foreground">passwords need strengthening</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shared Items</CardTitle>
            <KeyRound className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sharedItems}</div>
            <p className="text-xs text-muted-foreground">items shared with teams</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Password Strength</CardTitle>
            <CardDescription>An overview of your password security.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="strength"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="count" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your most recently modified credentials.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {recentItems.length > 0 ? (
              <GroupedVaultCard items={recentItems} onAddAnother={handleOpenDialog} />
            ) : (
              <p className="text-center text-muted-foreground">No recent activity.</p>
            )}
          </CardContent>
        </Card>
      </div>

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
