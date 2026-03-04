'use client';

import { useParams, useRouter } from 'next/navigation';
import { iconMap, type VaultItem } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff, Copy, Wifi, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { NewCredentialDialog } from '@/components/new-credential-dialog';
import { vaultService } from '@/lib/db-service';

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { toast } = useToast();
  
  const [item, setItem] = useState<VaultItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [visibility, setVisibility] = useState({
    password: false,
    apiKey: false,
    cvv: false,
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await vaultService.getItem(id);
        setItem(data);
      } catch (error) {
        console.error('Error fetching item:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleUpdateCredential = async (updatedItem: VaultItem) => {
    try {
      const { id, ...data } = updatedItem;
      await vaultService.updateItem(id, data);
      setItem(updatedItem);
      toast({ title: 'Credential updated successfully' });
    } catch (error) {
      console.error('Error updating:', error);
      toast({ title: 'Failed to update', variant: 'destructive' });
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    try {
      await vaultService.deleteItem(item.id);
      toast({ title: 'Credential deleted' });
      router.push('/');
    } catch (error) {
      console.error('Error deleting:', error);
      toast({ title: 'Failed to delete', variant: 'destructive' });
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Item not found</h1>
        <p className="text-muted-foreground">The item you are looking for does not exist.</p>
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
    if (!value) return null;

    const isVisible = field ? visibility[field] : false;
    const valueString = String(value);

    return (
      <div className="flex items-center justify-between py-3">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
            <span className="font-mono text-sm">
                {isSensitive ? (isVisible ? valueString : '•'.repeat(valueString.length)) : valueString}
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
            <div className="relative w-full max-w-sm rounded-xl bg-gradient-to-br from-primary via-blue-800 to-indigo-900 p-6 text-primary-foreground shadow-lg self-center">
              <div className="flex justify-between items-start">
                <div className='flex flex-col'>
                  <span className="text-xs opacity-80">Credit Card</span>
                  <span className="font-semibold">{item.name}</span>
                </div>
                <Wifi className="h-6 w-6 opacity-90" />
              </div>
              <div className="mt-8 font-mono text-xl tracking-widest">
                {item.cardNumber?.replace(/(.{4})/g, '$1 ').trim()}
              </div>
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <span className="text-xs opacity-80">Card Holder</span>
                  <p className="font-medium">{item.user}</p>
                </div>
                <div>
                  <span className="text-xs opacity-80">Expires</span>
                  <p className="font-medium">{item.cardExpiry}</p>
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
          <CardHeader className="flex flex-row items-start sm:items-center justify-between">
              <div className='flex items-center gap-4'>
                  {Icon && <Icon className="h-8 w-8 text-accent" />}
                  <div>
                      <CardTitle>{item.name}</CardTitle>
                      <CardDescription>Type: {item.type} | Last Modified: {item.lastModified}</CardDescription>
                  </div>
              </div>
              <div className="flex gap-2 mt-4 sm:mt-0">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(true)}>
                      <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button variant="destructive" onClick={handleDelete}>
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
