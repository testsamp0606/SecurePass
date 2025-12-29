'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { vaultItems, type VaultItem } from '@/lib/data';
import { PlusCircle, Shield, KeyRound, AlertTriangle } from 'lucide-react';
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

const chartData = [
  { strength: 'Weak', count: vaultItems.filter(item => item.strength === 'Weak').length, fill: 'hsl(var(--destructive))' },
  { strength: 'Fair', count: vaultItems.filter(item => item.strength === 'Fair').length, fill: 'hsl(var(--primary) / 0.7)' },
  { strength: 'Good', count: vaultItems.filter(item => item.strength === 'Good').length, fill: 'hsl(var(--primary) / 0.5)' },
  { strength: 'Strong', count: vaultItems.filter(item => item.strength === 'Strong').length, fill: 'hsl(var(--primary))' },
];

const chartConfig = {
  count: {
    label: 'Count',
  },
};

export default function DashboardPage() {
  const [items, setItems] = useState<VaultItem[]>(vaultItems);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogDefaultType, setDialogDefaultType] = useState<VaultItem['type'] | undefined>(undefined);

  const totalItems = items.length;
  const weakPasswords = items.filter(item => item.strength === 'Weak').length;
  const sharedItems = 3; // Placeholder

  const recentItems = [...items]
    .sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime())
    .slice(0, 5);

  const handleAddCredential = (newItem: Omit<VaultItem, 'id' | 'lastModified'>) => {
    const newCredential: VaultItem = {
      ...newItem,
      id: (items.length + 1).toString(),
      lastModified: new Date().toISOString(),
    };
    setItems(prevItems => [newCredential, ...prevItems]);
  };
  
  const handleUpdateCredential = (updatedItem: VaultItem) => {
    setItems(prevItems => prevItems.map(item => item.id === updatedItem.id ? { ...item, ...updatedItem, lastModified: 'Just now' } : item));
  };

  const handleOpenDialog = (type?: VaultItem['type']) => {
    setDialogDefaultType(type || 'Password');
    setIsDialogOpen(true);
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
