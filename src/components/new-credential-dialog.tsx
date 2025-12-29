'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { VaultItem, iconMap } from '@/lib/data';
import { iconNames } from '@/lib/icon-names';
import { LucideIcon } from 'lucide-react';

interface NewCredentialDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddCredential: (item: Omit<VaultItem, 'id' | 'lastModified'>) => void;
}

export function NewCredentialDialog({
  isOpen,
  onOpenChange,
  onAddCredential,
}: NewCredentialDialogProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<VaultItem['type']>('Password');
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [icon, setIcon] = useState<keyof typeof iconMap>('KeyRound');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCredential({
      name,
      type,
      user,
      password,
      icon,
      strength: 'Good', // Placeholder
    });
    onOpenChange(false);
    // Reset form
    setName('');
    setType('Password');
    setUser('');
    setPassword('');
    setIcon('KeyRound');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Credential</DialogTitle>
          <DialogDescription>
            Save a new secret to your personal vault.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <Select
                value={type}
                onValueChange={(value) => setType(value as VaultItem['type'])}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Password">Password</SelectItem>
                  <SelectItem value="Secure Note">Secure Note</SelectItem>
                  <SelectItem value="Credit Card">Credit Card</SelectItem>
                  <SelectItem value="API Key">API Key</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="icon" className="text-right">
                Icon
              </Label>
              <Select
                value={icon}
                onValueChange={(value) => setIcon(value as keyof typeof iconMap)}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select an icon" />
                </SelectTrigger>
                <SelectContent>
                  {iconNames.map((iconName) => (
                    <SelectItem key={iconName} value={iconName}>
                      {iconName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="user" className="text-right">
                Username
              </Label>
              <Input
                id="user"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="col-span-3"
              />
            </div>
            {type === 'Password' && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="password" className="text-right">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="col-span-3"
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">Save Credential</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
