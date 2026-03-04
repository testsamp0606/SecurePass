'use client';

import { VaultItem } from '@/lib/data';
import { VaultCard } from './vault-card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { ChevronDown, ChevronUp } from 'lucide-react';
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

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(groupedItems).map(([name, group]) => {
        if (group.length === 1) {
          return <VaultCard key={group[0].id} item={group[0]} onAddAnother={onAddAnother} />;
        }

        return (
          <CollapsibleGroup 
            key={name} 
            name={name} 
            group={group} 
            onAddAnother={onAddAnother} 
          />
        );
      })}
    </div>
  );
}

function CollapsibleGroup({ name, group, onAddAnother }: { name: string, group: VaultItem[], onAddAnother: any }) {
    const [isOpen, setIsOpen] = useState(false);
    const firstItem = group[0];

    return (
        <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="rounded-lg border bg-card text-card-foreground shadow-sm transition-all data-[state=open]:shadow-md data-[state=open]:border-primary/50 overflow-hidden"
        >
            <CollapsibleTrigger asChild>
                <div className="flex items-center justify-between p-2 pl-4 cursor-pointer hover:bg-muted/50 transition-colors group">
                    <div className="flex-grow">
                        <VaultCard item={firstItem} isGroupedHeader onAddAnother={onAddAnother} />
                    </div>
                    <div className="flex items-center gap-3 pr-3">
                        <div className="flex flex-col items-end">
                             <Badge variant="secondary" className="px-1.5 py-0.5 text-[10px] font-bold">
                                {group.length} RECORDS
                            </Badge>
                        </div>
                        <div className="text-muted-foreground group-hover:text-primary transition-colors">
                            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </div>
                    </div>
                </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="bg-muted/5 border-t animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">
                            Individual Records for {name}
                        </span>
                    </div>
                    <div className="grid gap-3">
                        {group.map((item) => (
                            <VaultCard key={item.id} item={item} onAddAnother={onAddAnother} />
                        ))}
                    </div>
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}
