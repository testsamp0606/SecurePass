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
  type LucideIcon,
} from 'lucide-react';
import type { VaultItem } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

const iconMap: { [key: string]: LucideIcon } = {
  KeyRound,
  FileText,
  Database,
  Code,
  CreditCard,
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

  const Icon = iconMap[item.icon] || ShieldAlert;

  return (
    <Card className="flex flex-col transition-all hover:shadow-md hover:shadow-primary/20">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="grid gap-1">
          <CardTitle className="flex items-center gap-2 text-lg font-headline">
            <Icon className="h-5 w-5 text-accent" />
            {item.name}
          </CardTitle>
          <CardDescription>
            {item.type} &middot; Owned by {item.user}
          </CardDescription>
        </div>
        <div className="ml-auto flex items-center gap-1">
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
      <CardContent className="flex-grow"></CardContent>
    </Card>
  );
}