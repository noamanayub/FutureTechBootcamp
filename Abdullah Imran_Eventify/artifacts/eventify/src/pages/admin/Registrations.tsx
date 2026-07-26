import { Link } from "wouter";
import { useGetAllRegistrations } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, LayoutDashboard } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function AdminRegistrations() {
  const { data: registrations, isLoading } = useGetAllRegistrations();

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="sticky top-24 space-y-2">
          <div className="px-4 pb-4">
            <h2 className="text-xl font-display font-bold">Admin Panel</h2>
          </div>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" asChild>
            <Link href="/admin"><LayoutDashboard className="mr-3 h-5 w-5" /> Overview</Link>
          </Button>
          <Button variant="secondary" className="w-full justify-start font-medium" asChild>
            <Link href="/admin/registrations"><TrendingUp className="mr-3 h-5 w-5" /> Registrations</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        <h1 className="text-3xl font-display font-bold">Registration Management</h1>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>All Registrations ({registrations?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : registrations && registrations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Event</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Registration Code</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrations.map((reg) => (
                    <TableRow key={reg.id} className="border-border">
                      <TableCell className="font-medium max-w-[200px] truncate">{reg.eventTitle}</TableCell>
                      <TableCell>{reg.userName}</TableCell>
                      <TableCell>
                        <span className="font-mono text-sm bg-muted px-2 py-1 rounded">
                          {reg.registrationCode}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={reg.status === 'active' ? 'outline' : 'destructive'} className={
                          reg.status === 'active' ? 'border-green-500/50 text-green-500' : ''
                        }>
                          {reg.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(reg.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No registrations found.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
