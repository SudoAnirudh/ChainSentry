import AppLayout from "@/components/dashboard-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";

const reports = [
  { id: 'REP-001', caseId: 'CASE-2024-001', date: '2024-07-21', result: 'Authentic' },
  { id: 'REP-002', caseId: 'CASE-2024-002', date: '2024-07-20', result: 'Authentic' },
  { id: 'REP-003', caseId: 'CASE-2024-002', date: '2024-07-17', result: 'Tampered' },
  { id: 'REP-004', caseId: 'CASE-2024-003', date: '2024-07-18', result: 'Authentic' },
];

export default function ReportsPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Reports"
        description="View and export verification reports."
      />
      <Card>
        <CardHeader>
          <CardTitle>Verification Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Case ID</TableHead>
                <TableHead>Date Generated</TableHead>
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.id}</TableCell>
                  <TableCell>{report.caseId}</TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>
                    <Badge variant={report.result === 'Authentic' ? 'default' : 'destructive'} className={report.result === 'Authentic' ? 'bg-green-500/80' : ''}>
                      {report.result}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      <FileDown className="mr-2 h-4 w-4" />
                      Export PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
