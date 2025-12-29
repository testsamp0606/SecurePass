'use client';

import {
  Card,
  CardContent,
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
  KeyRound,
  FileText,
  Database,
  Code,
  CreditCard,
  Mail,
  Facebook,
  Twitter,
  ShoppingCart,
  Clapperboard,
  Music,
  type LucideIcon,
} from 'lucide-react';
import type { VaultItem } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import { Progress } from './ui/progress';

const iconMap: { [key: string]: LucideIcon } = {
  KeyRound,
  FileText,
  Database,
  Code,
  CreditCard,
  Mail,
  Facebook,
  Twitter,
  ShoppingCart,
  Clapperboard,
  Music,
};

interface VaultCardProps {
  item: VaultItem;
}

export function VaultCard({ item }: VaultCardProps) {
  const { toast } = useToast();

  const handleBreachCheck = () => {
    toast({
      title: 'Breach Scan Complete',
      description: `No breaches found for "${item.name}".`,
    });
  };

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

  const Icon = iconMap[item.icon] || ShieldAlert;
  const strengthValue = item.strength ? getStrength(item.strength) : undefined;
  const strengthColor = item.strength
    ? getStrengthColor(item.strength)
    : 'bg-muted';

  return (
    <Card className="flex flex-col transition-all hover:shadow-md hover:border-primary/50">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Icon className="h-6 w-6 text-accent" />
          <div className="grid gap-1">
            <CardTitle className="text-base font-medium">{item.name}</CardTitle>
            <CardDescription className="text-xs">
              Username: {item.user}
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center gap-2">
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
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">More</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Eye className="mr-2 h-4 w-4" />
                View Secret
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBreachCheck}>
                <ShieldAlert className="mr-2 h-4 w-4" />
                Check for Breaches
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
    </Card>
  );
}
