import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { PasswordGenerator } from '@/components/password-generator';
import { EncryptionToolSuggester } from '@/components/encryption-tool-suggester';

export default function SecurityToolsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Security Tools
        </h1>
      </div>
      <Tabs defaultValue="password-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="password-generator">
            Password Generator
          </TabsTrigger>
          <TabsTrigger value="encryption-suggester">
            Encryption Suggester
          </TabsTrigger>
        </TabsList>
        <TabsContent value="password-generator" className="mt-6">
          <PasswordGenerator />
        </TabsContent>
        <TabsContent value="encryption-suggester" className="mt-6">
          <EncryptionToolSuggester />
        </TabsContent>
      </Tabs>
    </div>
  );
}
