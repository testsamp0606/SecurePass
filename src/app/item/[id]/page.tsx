'use client';

import { useParams } from 'next/navigation';
import { vaultItems, iconMap } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff, Copy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function ItemDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const item = vaultItems.find((i) => i.id === id);
  const [visibility, setVisibility] = useState({
    password: false,
    apiKey: false,
    cvv: false,
  });
  const { toast } = useToast();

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

  const handleCopy = (value: string | undefined, fieldName: string) => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    toast({
      title: 'Copied to clipboard!',
      description: `${fieldName} has been copied to your clipboard.`,
    });
  };

  const renderSensitiveField = (
    label: string, 
    value: string | undefined, 
    field: keyof typeof visibility
  ) => {
    if (!value) return null;
    const isVisible = visibility[field];
    return (
      <div className="flex items-center gap-2">
        <strong className="w-24">{label}:</strong>
        <div className="relative flex-grow">
           <Input
            type={isVisible ? 'text' : 'password'}
            value={value}
            readOnly
            className="pr-20"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            <Button variant="ghost" size="icon" onClick={() => toggleVisibility(field)}>
              {isVisible ? <EyeOff /> : <Eye />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleCopy(value, label)}>
              <Copy />
            </Button>
          </div>
        </div>
      </div>
    );
  };


  const Icon = iconMap[item.icon];

  const renderDetails = () => {
    switch (item.type) {
      case 'Password':
        return (
          <>
            <p><strong>Username:</strong> {item.user}</p>
            {renderSensitiveField('Password', item.password, 'password')}
          </>
        );
      case 'Credit Card':
        return (
          <>
            <p><strong>Card Number:</strong> {item.cardNumber}</p>
            <p><strong>Expiry:</strong> {item.cardExpiry}</p>
            {renderSensitiveField('CVV', item.cardCvv, 'cvv')}
          </>
        );
      case 'API Key':
        return (
          <>
            {item.user && <p><strong>Username:</strong> {item.user}</p>}
            {renderSensitiveField('API Key', item.apiKey, 'apiKey')}
          </>
        );
      case 'Database':
        return (
          <>
            <p><strong>Username:</strong> {item.user}</p>
            {renderSensitiveField('Password', item.password, 'password')}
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
