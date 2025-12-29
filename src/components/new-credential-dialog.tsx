'use client';

import { useState, useEffect } from 'react';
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
import { Textarea } from './ui/textarea';

interface NewCredentialDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddCredential?: (item: Omit<VaultItem, 'id' | 'lastModified'>) => void;
  onUpdateCredential?: (item: VaultItem) => void;
  itemToEdit?: VaultItem;
  defaultType?: VaultItem['type'];
}

const typeToIconMap: Record<VaultItem['type'], keyof typeof iconMap> = {
  'Password': 'KeyRound',
  'Secure Note': 'FileText',
  'Credit Card': 'CreditCard',
  'API Key': 'Code',
  'Database': 'Database',
  'Secret File': 'File',
};

export function NewCredentialDialog({
  isOpen,
  onOpenChange,
  onAddCredential,
  onUpdateCredential,
  itemToEdit,
  defaultType = 'Password',
}: NewCredentialDialogProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<VaultItem['type']>(defaultType);
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [icon, setIcon] = useState<keyof typeof iconMap>(typeToIconMap[defaultType]);
  const [note, setNote] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [dbHost, setDbHost] = useState('');
  const [dbPort, setDbPort] = useState<number | ''>('');
  const [dbServiceId, setDbServiceId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [fileName, setFileName] = useState('');

  const isEditMode = !!itemToEdit;

  useEffect(() => {
    if (isOpen) {
      if (itemToEdit) {
        // Pre-fill form for editing
        setName(itemToEdit.name);
        setType(itemToEdit.type);
        setIcon(itemToEdit.icon);
        setUser(itemToEdit.user || '');
        setPassword(itemToEdit.password || '');
        setNote(itemToEdit.note || '');
        setApiKey(itemToEdit.apiKey || '');
        setDbHost(itemToEdit.dbHost || '');
        setDbPort(itemToEdit.dbPort || '');
        setDbServiceId(itemToEdit.dbServiceId || '');
        setCardNumber(itemToEdit.cardNumber || '');
        setCardExpiry(itemToEdit.cardExpiry || '');
        setCardCvv(itemToEdit.cardCvv || '');
        setFileName(itemToEdit.type === 'Secret File' ? itemToEdit.user : '');
      } else {
        // Reset for adding new, respecting defaultType
        resetForm(true);
        setType(defaultType);
        setIcon(typeToIconMap[defaultType]);
      }
    } else {
        resetForm(false);
    }
  }, [isOpen, itemToEdit, defaultType]);

  const handleTypeChange = (newType: VaultItem['type']) => {
    setType(newType);
    if (!isEditMode) { // Only auto-change icon if not editing
        setIcon(typeToIconMap[newType]);
    }
  }

  const resetForm = (isOpening: boolean) => {
    // Only reset if the dialog is not being opened for an edit
    if (!itemToEdit || !isOpening) {
        setName('');
        setUser('');
        setPassword('');
        setNote('');
        setApiKey('');
        setDbHost('');
        setDbPort('');
        setDbServiceId('');
        setCardNumber('');
        setCardExpiry('');
        setCardCvv('');
        setFileName('');
        // Reset type and icon only if not preserving them
        if (!isOpening) {
            setType(defaultType);
            setIcon(typeToIconMap[defaultType]);
        }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditMode && onUpdateCredential) {
      const updatedData: VaultItem = {
        ...itemToEdit,
        name,
        type,
        user: type === 'Credit Card' ? name : (type === 'Secret File' ? fileName : (type === 'Secure Note' ? '' : user)),
        icon,
        password: password || undefined,
        note: note || undefined,
        apiKey: apiKey || undefined,
        dbHost: dbHost || undefined,
        dbPort: dbPort ? Number(dbPort) : undefined,
        dbServiceId: dbServiceId || undefined,
        cardNumber: cardNumber || undefined,
        cardExpiry: cardExpiry || undefined,
        cardCvv: cardCvv || undefined,
      };
      onUpdateCredential(updatedData);
    } else if (!isEditMode && onAddCredential) {
      let credentialData: Omit<VaultItem, 'id' | 'lastModified'> = {
        name,
        type,
        user,
        icon,
        strength: 'Good', // Placeholder
      };

      switch (type) {
        case 'Password':
          credentialData = { ...credentialData, password };
          break;
        case 'Secure Note':
          credentialData = { ...credentialData, note, user: '' };
          break;
        case 'API Key':
          credentialData = { ...credentialData, apiKey, password };
          break;
        case 'Database':
          credentialData = { ...credentialData, dbHost, password, dbPort: dbPort ? Number(dbPort) : undefined, dbServiceId };
          break;
        case 'Credit Card':
          credentialData = { ...credentialData, user: name, cardNumber, cardExpiry, cardCvv };
          break;
        case 'Secret File':
          credentialData = { ...credentialData, user: fileName, icon: 'File' };
          break;
      }
      onAddCredential(credentialData);
    }

    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Credential' : 'Add New Credential'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? 'Update the details of your secret.' : 'Save a new secret to your personal vault.'}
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
                placeholder={type === 'Credit Card' ? 'e.g. Personal Visa' : 'e.g. My Awesome App'}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <Select
                value={type}
                onValueChange={(value) => handleTypeChange(value as VaultItem['type'])}
                disabled={isEditMode}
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
                  <SelectItem value="Secret File">Secret File</SelectItem>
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
            
            {type === 'Password' && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="user" className="text-right">
                    Username
                  </Label>
                  <Input
                    id="user"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    className="col-span-3"
                    placeholder="Username or email"
                  />
                </div>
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
              </>
            )}

            {type === 'Secure Note' && (
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="note" className="text-right pt-2">
                  Note
                </Label>
                <Textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="col-span-3 min-h-[100px]"
                  placeholder="Your secure note..."
                />
              </div>
            )}

            {type === 'Credit Card' && (
              <>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="cardNumber" className="text-right">
                    Card Number
                  </Label>
                  <Input
                    id="cardNumber"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="col-span-3"
                    placeholder="**** **** **** ****"
                  />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="cardExpiry" className="text-right">
                    Expiry
                  </Label>
                  <Input
                    id="cardExpiry"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="col-span-3"
                    placeholder="MM/YY"
                  />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="cardCvv" className="text-right">
                    CVV
                  </Label>
                  <Input
                    id="cardCvv"
                    type="password"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="col-span-3"
                    placeholder="***"
                  />
                </div>
              </>
            )}
            
            {type === 'Secret File' && (
               <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="file" className="text-right">
                    File
                  </Label>
                   <Input
                    id="file"
                    type={isEditMode ? 'text' : 'file'}
                    readOnly={isEditMode}
                    value={isEditMode ? fileName : undefined}
                    onChange={(e) => !isEditMode && setFileName((e.target as HTMLInputElement).files?.[0]?.name || '')}
                    className="col-span-3"
                  />
                </div>
            )}

            {type === 'API Key' && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="user" className="text-right">
                    Username
                  </Label>
                  <Input
                    id="user"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    className="col-span-3"
                    placeholder="(optional)"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="apiKey" className="text-right">
                    API Key
                  </Label>
                  <Input
                    id="apiKey"
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="col-span-3"
                  />
                </div>
              </>
            )}

            {type === 'Database' && (
              <>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="user" className="text-right">
                    Username
                  </Label>
                  <Input
                    id="user"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    className="col-span-3"
                    placeholder="Database username"
                  />
                </div>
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
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dbHost" className="text-right">
                    Host
                  </Label>
                  <Input
                    id="dbHost"
                    value={dbHost}
                    onChange={(e) => setDbHost(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., db.example.com"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dbPort" className="text-right">
                    Port
                  </Label>
                  <Input
                    id="dbPort"
                    type="number"
                    value={dbPort}
                    onChange={(e) => setDbPort(e.target.value === '' ? '' : Number(e.target.value))}
                    className="col-span-3"
                    placeholder="e.g., 5432"
                  />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dbServiceId" className="text-right">
                    Service ID
                  </Label>
                  <Input
                    id="dbServiceId"
                    value={dbServiceId}
                    onChange={(e) => setDbServiceId(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., bxd-123-ax"
                  />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">{isEditMode ? 'Save Changes' : 'Save Credential'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
