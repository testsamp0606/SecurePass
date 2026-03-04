'use client';

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { type AuditLog, auditLogs as mockLogs } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Shield, Loader2 } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

export default function AuditTrailPage() {
  const firestore = useFirestore();
  
  const auditQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'auditLogs'), orderBy('date', 'desc'), limit(50));
  }, [firestore]);

  const { data: dbLogs, loading } = useCollection<AuditLog>(auditQuery);
  const logs = firestore ? dbLogs : mockLogs;

  const getActionBadgeVariant = (action: string) => {
    if (action.includes('Viewed')) return 'outline';
    if (action.includes('Updated') || action.includes('Invited') || action.includes('Created')) return 'secondary';
    if (action.includes('Alert') || action.includes('Breach')) return 'destructive';
    return 'default';
  };

  if (firestore && loading && dbLogs.length === 0) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Audit Trail
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
          <CardDescription>
            A detailed record of all activities within your organization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={log.user === 'System' ? undefined : log.avatarUrl} alt={log.user} />
                        <AvatarFallback>
                          {log.user === 'System' ? <Shield className="h-4 w-4" /> : log.user.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{log.user}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getActionBadgeVariant(log.action)}>
                      {log.action}
                    </Badge>
                  </TableCell>
                  <TableCell>{log.details}</TableCell>
                  <TableCell className="whitespace-nowrap">{log.date}</TableCell>
                  <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
