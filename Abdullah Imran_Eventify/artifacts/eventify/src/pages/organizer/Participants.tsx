import { useParams, Link } from "wouter";
import { useGetEventRegistrations, useGetEvent } from "@workspace/api-client-react";
import { getGetEventRegistrationsQueryKey, getGetEventQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function Participants() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: event, isLoading: loadingEvent } = useGetEvent(id, {
    query: {
      enabled: !!id,
      queryKey: getGetEventQueryKey(id)
    }
  });

  const { data: registrations, isLoading } = useGetEventRegistrations(id, {
    query: {
      enabled: !!id,
      queryKey: getGetEventRegistrationsQueryKey(id)
    }
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary" asChild>
        <Link href="/organizer">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Link>
      </Button>

      <div className="mb-6">
        {loadingEvent ? (
          <Skeleton className="h-10 w-96 mb-2" />
        ) : (
          <>
            <h1 className="text-3xl font-display font-bold mb-2">Participants</h1>
            <p className="text-muted-foreground">{event?.title}</p>
          </>
        )}
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Registered Attendees ({registrations?.length || 0})
          </CardTitle>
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
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Registration Code</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Registered On</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((reg) => (
                  <TableRow key={reg.id} className="border-border">
                    <TableCell className="font-medium">{reg.userName || "—"}</TableCell>
                    <TableCell>{reg.userEmail || "—"}</TableCell>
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
                    <TableCell className="text-muted-foreground">
                      {formatDate(reg.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <p>No registrations yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
