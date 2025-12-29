'use client';

import { VaultItem } from '@/lib/data';
import { VaultCard } from './vault-card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from './ui/button';
import { ChevronsUpDown, ChevronUp } from 'lucide-react';
import { Badge } from './ui/badge';
import { useState } from 'react';

interface GroupedVaultCardProps {
  items: VaultItem[];
  onAddAnother: (type: VaultItem['type']) => void;
}

export function GroupedVaultCard({ items, onAddAnother }: GroupedVaultCardProps) {
  const groupedItems = items.reduce((acc, item) => {
    (acc[item.name] = acc[item.name] || []).push(item);
    return acc;
  }, {} as Record<string, VaultItem[]>);

  const [openCollapsible, setOpenCollapsible] = useState<string | null>(null);

  const handleOpenChange = (isOpen: boolean, name: string) => {
    if (isOpen) {
      setOpenCollapsible(name);
    } else {
      if (openCollapsible === name) {
        setOpenCollapsible(null);
      }
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(groupedItems).map(([name, group]) => {
        if (group.length === 1) {
          return <VaultCard key={group[0].id} item={group[0]} onAddAnother={onAddAnother} />;
        }

        const isOpen = openCollapsible === name;

        return (
          <Collapsible
            key={name}
            open={isOpen}
            onOpenChange={(open) => handleOpenChange(open, name)}
            className="rounded-lg border bg-card text-card-foreground shadow-sm transition-all data-[state=open]:shadow-md data-[state=open]:border-primary/50"
          >
            <div className="flex items-center justify-between p-2 pl-4">
              <div className="flex-grow">
                <VaultCard item={group[0]} isGroupedHeader onAddAnother={onAddAnother} />
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="w-9 p-0">
                  <div className="relative">
                    <Badge variant="secondary" className="absolute -top-2 -right-2 px-1.5 py-0.5 text-xs">
                        {group.length}
                    </Badge>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronsUpDown className="h-4 w-4" />}
                  </div>
                  <span className="sr-only">Toggle</span>
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-2 p-4 pt-0">
              {group.slice(1).map((item) => (
                <VaultCard key={item.id} item={item} onAddAnother={onAddAnother} />
              ))}
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
}
