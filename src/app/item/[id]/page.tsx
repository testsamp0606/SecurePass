'use client';

import { useParams } from 'next/navigation';
import { vaultItems, iconMap } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff, Copy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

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

  const DetailField = ({
    label,
    value,
    isSensitive = false,
    field,
  }: {
    label: string;
    value: string | undefined;
    isSensitive?: boolean;
    field?: keyof typeof visibility;
  }) => {
    if (!value) return null;

    const isVisible = field ? visibility[field] : false;

    return (
      <div className="flex items-center justify-between py-3">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
            <span className="font-mono text-sm">
                {isSensitive ? (isVisible ? value : '•'.repeat(value.length)) : value}
            </span>
            {isSensitive && field && (
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toggleVisibility(field)}>
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
            )}
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(value, label)}>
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
        return (
          <>
            {item.user && <><DetailField label="Username" value={item.user} /><Separator /></>}
            {item.password && <DetailField label="Password" value={item.password} isSensitive field="password" />}
          </>
        );
      case 'Credit Card':
        return (
          <>
            <DetailField label="Card Number" value={item.cardNumber} />
            <Separator />
            <DetailField label="Expiry" value={item.cardExpiry} />
            <Separator />
            <DetailField label="CVV" value={item.cardCvv} isSensitive field="cvv" />
          </>
        );
      case 'API Key':
        return (
          <>
            {item.user && <><DetailField label="Username" value={item.user} /><Separator /></>}
            <DetailField label="API Key" value={item.apiKey} isSensitive field="apiKey" />
          </>
        );
      case 'Database':
        return (
          <>
            <DetailField label="Username" value={item.user} />
            <Separator />
            <DetailField label="Password" value={item.password} isSensitive field="password" />
            <Separator />
            <DetailField label="Host" value={item.dbHost} />
          </>
        );
      case 'Secure Note':
        return (
          <div className="py-4">
             <div className="flex justify-between items-start">
              <pre className="whitespace-pre-wrap m-0 p-0 bg-transparent font-sans">{item.note}</pre>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 -mt-2" onClick={() => handleCopy(item.note, 'Note')}>
                  <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        );
      case 'Secret File':
        return <DetailField label="File Name" value={item.user} />;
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
        <CardContent className="space-y-0 text-sm px-6 pt-2 divide-y divide-border">
          {renderDetails()}
        </CardContent>
      </Card>
    </div>
  );
}
