'use client';

import { useState, useMemo } from 'react';
import {
  BadgeCheck,
  Hourglass,
  Package,
  Search,
  FileDown,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { evidences as allEvidences, type Evidence } from '@/lib/data';
import CopyButton from '@/components/copy-button';

const StatCard = ({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  icon: React.ElementType;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const statusStyles: Record<Evidence['status'], string> = {
  Verified: 'bg-green-500/20 text-green-400 border-green-500/30',
  Pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Tampered: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function DashboardClient() {
  const [searchTerm, setSearchTerm] = useState('');

  const stats = useMemo(() => {
    return {
      total: allEvidences.length,
      verified: allEvidences.filter(e => e.status === 'Verified').length,
      pending: allEvidences.filter(e => e.status === 'Pending').length,
    };
  }, []);

  const filteredEvidences = useMemo(() => {
    return allEvidences.filter(
      evidence =>
        evidence.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        evidence.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        evidence.uploader.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of all evidence registered on the blockchain."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatCard
          title="Total Evidence"
          value={stats.total}
          icon={Package}
        />
        <StatCard
          title="Verified Files"
          value={stats.verified}
          icon={BadgeCheck}
        />
        <StatCard
          title="Pending Verifications"
          value={stats.pending}
          icon={Hourglass}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Case Records</CardTitle>
          <div className="flex items-center gap-4 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, case ID, or uploader..."
                className="pl-10"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <FileDown className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Evidence Name</TableHead>
                <TableHead>Case ID</TableHead>
                <TableHead>Uploader</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Blockchain Tx</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvidences.map(evidence => (
                <TableRow key={evidence.id}>
                  <TableCell className="font-medium">{evidence.name}</TableCell>
                  <TableCell>{evidence.caseId}</TableCell>
                  <TableCell>{evidence.uploader}</TableCell>
                  <TableCell>{evidence.dateAdded}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusStyles[evidence.status]}
                    >
                      {evidence.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <a
                        href="#"
                        className="truncate text-sm text-primary hover:underline"
                        onClick={e => e.preventDefault()}
                      >
                        {evidence.txHash.substring(0, 12)}...
                      </a>
                      <CopyButton textToCopy={evidence.txHash} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
