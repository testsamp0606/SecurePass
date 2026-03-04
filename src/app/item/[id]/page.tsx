'use client';

import { useParams, useRouter } from 'next/navigation';
import { iconMap, type VaultItem, vaultItems as mockItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff, Copy, Wifi, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { NewCredentialDialog } from '@/components/new-credential-dialog';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { toast } = useToast();
  const firestore = useFirestore();
  
  const [visibility, setVisibility] = useState({
    password: false,
    apiKey: false,
    cvv: false,
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Firestore Data Fetching
  const itemRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'vaultItems', id);
  }, [firestore, id]);

  const { data: dbItem, loading } = useDoc<VaultItem>(itemRef);
  
  // Fallback to mock data if not connected or loading
  const item = firestore ? dbItem : mockItems.find(i => i.id === id);

  const handleUpdateCredential = async (updatedItem: VaultItem) => {
    const lastModified = new Date().toISOString();
    if (!firestore) {
      toast({ title: 'Simulated Update', description: 'Changes saved locally.' });
      return;
    }
    const { id: itemId, ...data } = updatedItem;
    updateDoc(doc(firestore, 'vaultItems', itemId), { ...data, lastModified })
      .then(() => toast({ title: 'Credential updated' }))
      .catch((e) => console.error('Update failed:', e));
  };

  const handleDelete = async () => {
    if (!item) return;
    if (!firestore) {
      toast({ title: 'Simulated Delete', description: 'Item removed from view.' });
      router.push('/');
      return;
    }
    deleteDoc(doc(firestore, 'vaultItems', item.id))
      .then(() => {
        toast({ title: 'Credential deleted' });
        router.push('/');
      })
      .catch((e) => console.error('Delete failed:', e));
  };

  if (firestore && loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-20">
        <h1 className="text-2xl font-bold">Item not found</h1>
        <p className="text-muted-foreground">The item you are looking for does not exist or has been deleted.</p>
        <Button asChild className="mt-4">
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>
      </div>
    );
  }

  const toggleVisibility = (field: keyof typeof visibility) => {
    setVisibility(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleCopy = (value: string | undefined | number, fieldName: string) => {
    if (!value) return;
    navigator.clipboard.writeText(String(value));
    toast({
      title: 'Copied to clipboard!',
      description: `${fieldName} has been copied to your clipboard.`,
    });
  };

  const DetailField = ({
    label,
    value,
    isSensitive = false,
    field,
  }: {
    label: string;
    value: string | undefined | number;
    isSensitive?: boolean;
    field?: keyof typeof visibility;
  }) => {
    if (!value && value !== 0) return null;

    const isVisible = field ? visibility[field] : false;
    const valueString = String(value);

    return (
      <div className="flex items-center justify-between py-3">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
            <span className="font-mono text-sm">
                {isSensitive ? (isVisible ? valueString : '•'.repeat(Math.min(valueString.length, 16))) : valueString}
            </span>
            {isSensitive && field && (
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toggleVisibility(field)}>
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
            )}
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(valueString, label)}>
                <Copy className="h-4 w-4" />
            </Button>
        </div>
      </div>
    );
  };


  const Icon = iconMap[item.icon];

  const renderDetails = () => {
    switch (item.type) {
      case 'Password':
      case 'API Key':
        return (
          <div className="divide-y divide-border rounded-md border px-4">
            {item.user && <DetailField label="Username" value={item.user} />}
            {item.password && <DetailField label="Password" value={item.password} isSensitive field="password" />}
            {item.apiKey && <DetailField label="API Key" value={item.apiKey} isSensitive field="apiKey" />}
          </div>
        );
       case 'Credit Card':
        return (
          <div className="flex flex-col gap-6">
            <div className="relative w-full max-w-sm rounded-xl bg-gradient-to-br from-primary via-blue-800 to-indigo-900 p-6 text-primary-foreground shadow-lg self-center overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Wifi className="h-24 w-24" />
              </div>
              <div className="flex justify-between items-start">
                <div className='flex flex-col'>
                  <span className="text-[10px] uppercase tracking-wider opacity-80">Secure Pass</span>
                  <span className="font-semibold">{item.name}</span>
                </div>
                <Wifi className="h-6 w-6 opacity-90" />
              </div>
              <div className="mt-8 font-mono text-xl tracking-widest">
                {item.cardNumber?.replace(/(.{4})/g, '$1 ').trim() || '•••• •••• •••• ••••'}
              </div>
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <span className="text-[10px] uppercase tracking-wider opacity-80">Card Holder</span>
                  <p className="font-medium text-sm">{item.user}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider opacity-80">Expires</span>
                  <p className="font-medium text-sm">{item.cardExpiry || '••/••'}</p>
                </div>
              </div>
            </div>
            <div className="divide-y divide-border rounded-md border px-4">
              <DetailField label="Card Number" value={item.cardNumber} />
              <DetailField label="CVV" value={item.cardCvv} isSensitive field="cvv" />
            </div>
          </div>
        );
      case 'Database':
        return (
          <div className='divide-y divide-border rounded-md border px-4'>
            <DetailField label="Host" value={item.dbHost} />
            <DetailField label="Port" value={item.dbPort} />
            <DetailField label="Service ID" value={item.dbServiceId} />
            <DetailField label="Username" value={item.user} />
            <DetailField label="Password" value={item.password} isSensitive field="password" />
          </div>
        );
      case 'Secure Note':
        return (
          <div className="relative rounded-lg border bg-amber-50/50 p-6 font-sans text-sm leading-relaxed text-stone-800 dark:bg-stone-900/50 dark:text-stone-200">
             <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={() => handleCopy(item.note, 'Note')}>
                  <Copy className="h-4 w-4" />
              </Button>
              <pre className="whitespace-pre-wrap font-sans bg-transparent p-0 m-0">{item.note}</pre>
          </div>
        );
      case 'Secret File':
        return (
          <div className="divide-y divide-border rounded-md border px-4">
            <DetailField label="File Name" value={item.user} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => router.back()}>
                  <ArrowLeft className="h-4 w-4" />
              </Button>
              <h1 className="font-headline text-3xl font-bold tracking-tight">
                  {item.name}
              </h1>
          </div>
        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className='flex items-center gap-4'>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    {Icon && <Icon className="h-8 w-8 text-primary" />}
                  </div>
                  <div>
                      <CardTitle className="text-xl">{item.name}</CardTitle>
                      <CardDescription>
                        {item.type} • Updated {new Date(item.lastModified).toLocaleDateString()}
                      </CardDescription>
                  </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => setIsEditDialogOpen(true)}>
                      <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button variant="destructive" className="flex-1 sm:flex-none" onClick={handleDelete}>
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                  </Button>
              </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm px-6 pt-2 pb-6">
            {renderDetails()}
          </CardContent>
        </Card>
      </div>
      <NewCredentialDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onUpdateCredential={handleUpdateCredential}
        itemToEdit={item}
      />
    </>
  );
}
