import { Link, useLocation, useParams } from "wouter";
import { useGetEvent, useCreateRegistration } from "@workspace/api-client-react";
import { getGetEventQueryKey } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Calendar, MapPin, Users, Ticket, ArrowLeft, Clock, Info, CheckCircle } from "lucide-react";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";

export default function EventDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: event, isLoading } = useGetEvent(id, {
    query: {
      enabled: !!id,
      queryKey: getGetEventQueryKey(id)
    }
  });

  const registerMutation = useCreateRegistration();

  const handleRegister = async () => {
    if (!user) {
      toast.error("Please login to register for this event");
      setLocation("/login");
      return;
    }

    try {
      const res = await registerMutation.mutateAsync({ data: { eventId: id } });
      queryClient.invalidateQueries({ queryKey: getGetEventQueryKey(id) });
      toast.success("Successfully registered!");
      setLocation(`/registration-confirmation/${res.id}`);
    } catch (e: any) {
      toast.error(e.response?.data?.error || "Failed to register. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Skeleton className="h-8 w-24 mb-6" />
        <Skeleton className="h-[400px] w-full rounded-2xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-2/3" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Event not found</h2>
        <Button onClick={() => setLocation("/events")}>Back to Events</Button>
      </div>
    );
  }

  const isFull = event.availableSeats <= 0;
  const isRegistered = event.isRegistered;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary" onClick={() => window.history.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>

      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden mb-8 border border-border shadow-lg">
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Ticket className="h-24 w-24 text-muted-foreground/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <Badge className="bg-primary text-primary-foreground mb-3">{event.categoryName || "General"}</Badge>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white drop-shadow-md">{event.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold mb-4 font-display flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" /> About this Event
            </h2>
            <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {event.description}
            </div>
          </section>

          {event.schedule && (
            <section>
              <h2 className="text-2xl font-bold mb-4 font-display">Schedule</h2>
              <div className="bg-card border border-border rounded-xl p-6 text-muted-foreground whitespace-pre-wrap">
                {event.schedule}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold mb-4 font-display">Organizer</h2>
            <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border/50">
              <div className="h-12 w-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                {event.organizerName?.charAt(0) || "O"}
              </div>
              <div>
                <div className="font-semibold text-lg">{event.organizerName}</div>
                {event.organizerEmail && <div className="text-sm text-muted-foreground">{event.organizerEmail}</div>}
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar / Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card className="border-primary/20 shadow-lg shadow-primary/5">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-6">
                  {event.ticketPrice === 0 ? "Free" : formatCurrency(event.ticketPrice)}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <div className="font-medium">{formatDate(event.date)}</div>
                      <div className="text-sm text-muted-foreground">
                        {formatTime(event.startTime)} - {formatTime(event.endTime)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <div className="font-medium">{event.venue}</div>
                      <div className="text-sm text-muted-foreground">{event.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <div className="font-medium">{event.availableSeats} spots available</div>
                      <div className="text-sm text-muted-foreground">out of {event.totalSeats} total</div>
                    </div>
                  </div>
                </div>

                {isRegistered ? (
                  <div className="bg-green-500/10 border border-green-500/20 text-green-500 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2">
                    <CheckCircle className="h-8 w-8" />
                    <span className="font-bold">You're Registered!</span>
                    <Button variant="outline" className="w-full mt-2 border-green-500/30 hover:bg-green-500/20" asChild>
                      <Link href="/dashboard">View in Dashboard</Link>
                    </Button>
                  </div>
                ) : (
                  <Button 
                    className="w-full h-12 text-lg font-bold" 
                    size="lg" 
                    disabled={isFull || registerMutation.isPending}
                    onClick={handleRegister}
                  >
                    {registerMutation.isPending ? "Processing..." : isFull ? "Event Full" : "Register Now"}
                  </Button>
                )}
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Secure checkout powered by Eventify
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
