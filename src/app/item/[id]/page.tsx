'use client';

import { useParams } from 'next/navigation';
import { vaultItems, iconMap } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function ItemDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const item = vaultItems.find((i) => i.id === id);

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

  const Icon = iconMap[item.icon];

  const renderDetails = () => {
    switch (item.type) {
      case 'Password':
        return (
          <>
            <p><strong>Username:</strong> {item.user}</p>
            <p><strong>Password:</strong> ********</p>
          </>
        );
      case 'Credit Card':
        return (
          <>
            <p><strong>Card Number:</strong> {item.cardNumber}</p>
            <p><strong>Expiry:</strong> {item.cardExpiry}</p>
            <p><strong>CVV:</strong> ***</p>
          </>
        );
      case 'API Key':
        return (
          <>
            {item.user && <p><strong>Username:</strong> {item.user}</p>}
            <p><strong>API Key:</strong> {item.apiKey}</p>
          </>
        );
      case 'Database':
        return (
          <>
            <p><strong>Username:</strong> {item.user}</p>
            <p><strong>Password:</strong> ********</p>
            <p><strong>Host:</strong> {item.dbHost}</p>
          </>
        );
      case 'Secure Note':
        return (
          <div className="prose dark:prose-invert">
            <pre className="whitespace-pre-wrap">{item.note}</pre>
          </div>
        );
      case 'Secret File':
        return <p><strong>File Name:</strong> {item.user}</p>;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-8">
        <div className="flex items-center gap-4">
             <Button asChild variant="outline" size="icon">
                <Link href="/">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
                {item.name}
            </h1>
        </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div className='flex items-center gap-4'>
                {Icon && <Icon className="h-8 w-8 text-accent" />}
                <div>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>Type: {item.type} | Last Modified: {item.lastModified}</CardDescription>
                </div>
            </div>
            <div className="flex gap-2">
                <Button variant="outline">
                    <Edit className="mr-2 h-4 w-4" /> Edit
                </Button>
                 <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          {renderDetails()}
        </CardContent>
      </Card>
    </div>
  );
}