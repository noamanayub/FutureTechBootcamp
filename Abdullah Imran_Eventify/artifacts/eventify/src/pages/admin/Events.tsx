import { Link } from "wouter";
import { useGetEvents, useToggleEventPublish, useDeleteEvent } from "@workspace/api-client-react";
import { getGetEventsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, LayoutDashboard, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminEvents() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetEvents();
  const togglePublish = useToggleEventPublish();
  const deleteEvent = useDeleteEvent();

  const handleApprove = async (id: number, currentStatus: string) => {
    try {
      await togglePublish.mutateAsync({ id, data: { status: 'published' } });
      queryClient.invalidateQueries({ queryKey: getGetEventsQueryKey() });
      toast.success("Event published successfully");
    } catch (e) {
      toast.error("Failed to publish event");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) return;
    
    try {
      await deleteEvent.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getGetEventsQueryKey() });
      toast.success("Event deleted successfully");
    } catch (e) {
      toast.error("Failed to delete event");
    }
  };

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
            <Link href="/admin/events"><Calendar className="mr-3 h-5 w-5" /> Events</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        <h1 className="text-3xl font-display font-bold">Event Management</h1>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>All Events ({data?.total || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : data?.events && data.events.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Event</TableHead>
                    <TableHead>Organizer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Registrations</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.events.map((event) => (
                    <TableRow key={event.id} className="border-border">
                      <TableCell className="font-medium max-w-[200px] truncate">{event.title}</TableCell>
                      <TableCell>{event.organizerName}</TableCell>
                      <TableCell>{formatDate(event.date)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          event.status === 'published' ? 'border-green-500/50 text-green-500' : 'border-orange-500/50 text-orange-500'
                        }>
                          {event.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{event.registrationCount || 0}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {event.status === 'draft' && (
                            <Button size="sm" variant="outline" onClick={() => handleApprove(event.id, event.status)}>
                              Approve
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDelete(event.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No events found.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
