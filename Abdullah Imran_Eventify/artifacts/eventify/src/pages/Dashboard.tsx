import { Link } from "wouter";
import { useGetMyRegistrations } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, QrCode, Ticket, ExternalLink, Settings } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function UserDashboard() {
  const { user } = useAuth();
  const { data: registrations, isLoading } = useGetMyRegistrations();

  const activeRegistrations = registrations?.filter(r => r.status === 'active') || [];
  const pastRegistrations = registrations?.filter(r => {
    if (r.status !== 'active') return false;
    // Assuming eventDate is string ISO date, if it's in the past
    if (!r.eventDate) return false;
    return new Date(r.eventDate) < new Date();
  }) || [];

  const upcomingRegistrations = activeRegistrations.filter(r => {
    if (!r.eventDate) return true;
    return new Date(r.eventDate) >= new Date();
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight mb-2">My Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.fullName}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/dashboard/profile">
              <Settings className="mr-2 h-4 w-4" /> Edit Profile
            </Link>
          </Button>
          <Button asChild>
            <Link href="/events">Find Events</Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-8">
        <TabsList className="bg-muted p-1">
          <TabsTrigger value="upcoming" className="px-6">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past" className="px-6">Past Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array(2).fill(0).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-1/2 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-6" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : upcomingRegistrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingRegistrations.map((reg) => (
                <Card key={reg.id} className="overflow-hidden border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                  <div className="h-2 bg-primary w-full" />
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-display font-bold text-xl line-clamp-1 flex-1 pr-4">{reg.eventTitle}</h3>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                        Confirmed
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 mb-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary/70" />
                        <span>{reg.eventDate ? formatDate(reg.eventDate) : 'Date TBA'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary/70" />
                        <span className="truncate">{reg.eventVenue || 'Venue TBA'}</span>
                      </div>
                    </div>

                    <div className="bg-muted rounded-lg p-4 flex items-center justify-between border border-border">
                      <div className="flex items-center gap-3">
                        <QrCode className="h-8 w-8 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Registration Code</div>
                          <div className="font-mono font-bold tracking-widest text-foreground">{reg.registrationCode}</div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/events/${reg.eventId}`}>
                          <ExternalLink className="h-5 w-5 text-muted-foreground" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed border-border bg-card/30">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Ticket className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">No upcoming events</h3>
                <p className="text-muted-foreground mb-6 max-w-sm">You haven't registered for any upcoming events yet. Discover great events happening near you.</p>
                <Button asChild>
                  <Link href="/events">Browse Events</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-6">
          {pastRegistrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastRegistrations.map((reg) => (
                <Card key={reg.id} className="overflow-hidden border-border/50 bg-muted/20 opacity-80">
                  <CardContent className="p-6">
                    <h3 className="font-display font-bold text-lg mb-2">{reg.eventTitle}</h3>
                    <div className="text-sm text-muted-foreground mb-4">
                      {reg.eventDate ? formatDate(reg.eventDate) : ''}
                    </div>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href={`/events/${reg.eventId}`}>View Event Page</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No past events to show.
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
