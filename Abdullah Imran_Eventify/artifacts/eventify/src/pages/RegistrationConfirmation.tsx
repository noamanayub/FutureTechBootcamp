import { useParams, Link } from "wouter";
import { useGetAllRegistrations } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, Calendar, MapPin, QrCode } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function RegistrationConfirmation() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: registrations, isLoading } = useGetAllRegistrations();
  const registration = registrations?.find(r => r.id === id);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-2xl">
        <Skeleton className="h-12 w-3/4 mb-4 mx-auto" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Registration not found</h2>
        <Button asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
      <div className="mb-8">
        <div className="mx-auto w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-12 w-12" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-3">Registration Confirmed!</h1>
        <p className="text-xl text-muted-foreground">You're all set for this event</p>
      </div>

      <Card className="border-primary/20 bg-card/60 backdrop-blur text-left">
        <CardContent className="p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-display font-bold mb-2">{registration.eventTitle}</h2>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{registration.eventDate ? formatDate(registration.eventDate) : 'Date TBA'}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{registration.eventVenue}, {registration.eventLocation}</span>
              </div>
            </div>
          </div>

          <div className="bg-muted rounded-xl p-6 border border-border">
            <div className="flex items-center justify-center gap-4 mb-4">
              <QrCode className="h-16 w-16 text-primary" />
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">Your Registration Code</div>
              <div className="text-3xl font-mono font-bold tracking-widest text-foreground">
                {registration.registrationCode}
              </div>
              <div className="text-xs text-muted-foreground mt-3">
                Present this code at the venue for check-in
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <Button className="w-full" size="lg" asChild>
              <Link href="/dashboard">Go to My Dashboard</Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/events/${registration.eventId}`}>View Event Details</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
