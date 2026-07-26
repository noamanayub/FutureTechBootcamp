import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { 
  useGetOrganizerStats, 
  useGetOrganizerEvents,
  useToggleEventPublish,
  useDeleteEvent
} from "@workspace/api-client-react";
import { getGetOrganizerEventsQueryKey, getGetOrganizerStatsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Plus, Users, LayoutDashboard, Settings, Ticket, Eye, Edit, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function OrganizerDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  // Redirect if not organizer or admin
  if (user && user.role === "user") {
    setLocation("/dashboard");
    return null;
  }

  const { data: stats, isLoading: isLoadingStats } = useGetOrganizerStats();
  const { data: events, isLoading: isLoadingEvents } = useGetOrganizerEvents();

  const togglePublish = useToggleEventPublish();
  const deleteEvent = useDeleteEvent();

  const handleTogglePublish = async (id: number, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'published' ? 'draft' : 'published';
      await togglePublish.mutateAsync({ id, data: { status: newStatus } });
      queryClient.invalidateQueries({ queryKey: getGetOrganizerEventsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetOrganizerStatsQueryKey() });
      toast.success(`Event ${newStatus === 'published' ? 'published' : 'unpublished'} successfully`);
    } catch (e) {
      toast.error("Failed to update event status");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) return;
    
    try {
      await deleteEvent.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getGetOrganizerEventsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetOrganizerStatsQueryKey() });
      toast.success("Event deleted successfully");
    } catch (e) {
      toast.error("Failed to delete event");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl flex flex-col md:flex-row gap-8">
      {/* Sidebar Nav */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="sticky top-24 space-y-2">
          <div className="px-4 pb-4">
            <h2 className="text-xl font-display font-bold">Organizer Panel</h2>
          </div>
          <Button variant="secondary" className="w-full justify-start font-medium" asChild>
            <Link href="/organizer"><LayoutDashboard className="mr-3 h-5 w-5" /> Overview</Link>
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" asChild>
            <Link href="/organizer/events/new"><Plus className="mr-3 h-5 w-5" /> Create Event</Link>
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" asChild>
            <Link href="/dashboard/profile"><Settings className="mr-3 h-5 w-5" /> Settings</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-display font-bold">Overview</h1>
          <Button asChild>
            <Link href="/organizer/events/new"><Plus className="mr-2 h-4 w-4" /> Create Event</Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {isLoadingStats ? <Skeleton className="h-8 w-16" /> : (
                <div className="text-3xl font-bold">{stats?.totalEvents || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {isLoadingStats ? <Skeleton className="h-8 w-16" /> : (
                <div className="text-3xl font-bold">{stats?.totalRegistrations || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Published</CardTitle>
              <Ticket className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {isLoadingStats ? <Skeleton className="h-8 w-16" /> : (
                <div className="text-3xl font-bold text-green-500">{stats?.publishedEvents || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card/60">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Drafts</CardTitle>
              <Settings className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {isLoadingStats ? <Skeleton className="h-8 w-16" /> : (
                <div className="text-3xl font-bold text-orange-500">{stats?.draftEvents || 0}</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Events List */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>My Events</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingEvents ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : events && events.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Event</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Registrations</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id} className="border-border">
                      <TableCell className="font-medium">
                        <div className="truncate max-w-[200px]" title={event.title}>{event.title}</div>
                      </TableCell>
                      <TableCell>{formatDate(event.date)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          event.status === 'published' ? 'border-green-500/50 text-green-500' : 'border-orange-500/50 text-orange-500'
                        }>
                          {event.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span>{event.registrationCount || 0} / {event.totalSeats}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <Settings className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setLocation(`/events/${event.id}`)}>
                              <Eye className="mr-2 h-4 w-4" /> View Public Page
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLocation(`/organizer/events/${event.id}/participants`)}>
                              <Users className="mr-2 h-4 w-4" /> View Participants
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLocation(`/organizer/events/${event.id}/edit`)}>
                              <Edit className="mr-2 h-4 w-4" /> Edit Event
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTogglePublish(event.id, event.status)}>
                              {event.status === 'published' ? 'Unpublish Event' : 'Publish Event'}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => handleDelete(event.id)}>
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>You haven't created any events yet.</p>
                <Button className="mt-4" variant="outline" asChild>
                  <Link href="/organizer/events/new">Create your first event</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
