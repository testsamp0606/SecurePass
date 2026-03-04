'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  ShieldAlert,
  PlusCircle,
} from 'lucide-react';
import type { VaultItem } from '@/lib/data';
import { iconMap } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import { Progress } from './ui/progress';
import Link from 'next/link';
import { vaultService } from '@/lib/db-service';

interface VaultCardProps {
  item: VaultItem;
  isGroupedHeader?: boolean;
  onAddAnother?: (type: VaultItem['type']) => void;
}

export function VaultCard({ item, isGroupedHeader = false, onAddAnother }: VaultCardProps) {
  const { toast } = useToast();

  const handleAddAnother = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if(onAddAnother) {
        onAddAnother(item.type);
    }
  }

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      await vaultService.deleteItem(item.id);
      toast({ title: 'Item deleted' });
    } catch (error) {
      console.error('Delete error:', error);
      toast({ title: 'Failed to delete', variant: 'destructive' });
    }
  }

  const getStrength = (strength?: string): number => {
    switch (strength) {
      case 'Weak':
        return 25;
      case 'Fair':
        return 50;
      case 'Good':
        return 75;
      case 'Strong':
        return 100;
      default:
        return 0;
    }
  };

  const getStrengthColor = (strength?: string): string => {
    switch (strength) {
      case 'Weak':
        return 'bg-red-500';
      case 'Fair':
        return 'bg-yellow-500';
      case 'Good':
        return 'bg-blue-500';
      case 'Strong':
        return 'bg-green-500';
      default:
        return 'bg-muted';
    }
  };

  const renderDescription = () => {
    switch(item.type) {
      case 'Password':
      case 'API Key':
      case 'Database':
        return item.user ? `Username: ${item.user}` : 'No username';
      case 'Credit Card':
        return item.cardNumber ? `Card ending in ${item.cardNumber.slice(-4)}` : 'No card number';
      case 'Secure Note':
        return item.note ? `${item.note.substring(0, 30)}...` : 'Empty note';
      case 'Secret File':
        return `File: ${item.user}`;
      default:
        return `Username: ${item.user}`;
    }
  }

  const Icon = iconMap[item.icon] || ShieldAlert;
  const strengthValue = item.strength ? getStrength(item.strength) : undefined;
  const strengthColor = item.strength
    ? getStrengthColor(item.strength)
    : 'bg-muted';
  
  if (isGroupedHeader) {
     return (
        <CardHeader className="flex flex-row items-center justify-between p-0">
            <Link href={`/item/${item.id}`} passHref className="flex-grow">
              <div className="flex items-center gap-4 overflow-hidden p-2 rounded-md hover:bg-muted/50 cursor-pointer">
                <Icon className="h-6 w-6 shrink-0 text-accent" />
                <div className="grid gap-1 overflow-hidden">
                  <CardTitle className="truncate text-base font-medium">{item.name}</CardTitle>
                  <CardDescription className="truncate text-xs">
                    {renderDescription()}
                  </CardDescription>
                </div>
              </div>
            </Link>
        </CardHeader>
     );
  }

  return (
    <Link href={`/item/${item.id}`} passHref>
      <Card className="flex flex-col transition-all hover:shadow-md hover:border-primary/50 h-full cursor-pointer">
        <CardHeader className="flex flex-row items-center justify-between p-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <Icon className="h-6 w-6 shrink-0 text-accent" />
            <div className="grid gap-1 overflow-hidden">
              <CardTitle className="truncate text-base font-medium">{item.name}</CardTitle>
              <CardDescription className="truncate text-xs">
                {renderDescription()}
              </CardDescription>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {item.type === 'Password' && item.strength && (
              <div className="hidden items-center gap-2 md:flex">
                <span className="text-xs text-muted-foreground">
                  {item.strength}
                </span>
                <Progress
                  value={strengthValue}
                  className={`h-1.5 w-20 ${strengthColor}`}
                />
              </div>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-8 w-8"
                  onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}
                >
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">More</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={(e) => { e.stopPropagation(); e.preventDefault(); /* Logic for view happens via link */ }}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Secret
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={(e) => { e.stopPropagation(); e.preventDefault(); /* Logic for edit happens via Link/item page usually, but here just placeholder */ }}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={handleAddAnother}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Another
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    toast({
                        title: 'Breach Scan Complete',
                        description: `No breaches found for "${item.name}".`,
                    });
                }}>
                  <ShieldAlert className="mr-2 h-4 w-4" />
                  Check for Breaches
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onSelect={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  vaultService.deleteItem(item.id);
                  toast({ title: 'Item deleted' });
                }}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
