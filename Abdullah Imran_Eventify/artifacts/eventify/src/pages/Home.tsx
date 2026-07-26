import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Ticket, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useGetFeaturedEvents } from "@workspace/api-client-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function HomePage() {
  const { data: featuredEvents, isLoading } = useGetFeaturedEvents();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.15),transparent_40%),radial-gradient(circle_at_bottom_left,hsl(var(--chart-2)/0.1),transparent_40%)]" />
        
        <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-6xl text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8"
          >
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">The premier event platform</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/60"
          >
            Discover. Create.<br className="hidden md:block" /> Experience.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Eventify connects people with unforgettable experiences. Whether you're organizing a massive conference or looking for a weekend workshop, we make it seamless.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base" asChild>
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base bg-background/50 backdrop-blur" asChild>
              <Link href="/register">Create an Account</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mb-2">Trending Now</h2>
              <p className="text-muted-foreground">Don't miss out on these popular events.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex group" asChild>
              <Link href="/events">
                View all <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array(3).fill(0).map((_, i) => (
                <Card key={i} className="overflow-hidden border-border/50">
                  <Skeleton className="h-48 w-full rounded-none" />
                  <CardContent className="p-6">
                    <Skeleton className="h-4 w-24 mb-4" />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3 mb-6" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))
            ) : Array.isArray(featuredEvents) && featuredEvents.length ? (
              featuredEvents.slice(0, 3).map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-colors h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-muted">
                      {event.imageUrl ? (
                        <img 
                          src={event.imageUrl} 
                          alt={event.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-secondary">
                          <Ticket className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-background/80 backdrop-blur text-foreground border-none">
                          {event.categoryName || "General"}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h3 className="font-display font-bold text-xl line-clamp-2">{event.title}</h3>
                        <div className="text-primary font-bold whitespace-nowrap">
                          {event.ticketPrice === 0 ? "Free" : formatCurrency(event.ticketPrice)}
                        </div>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground mb-6 flex-1">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(event.date)} at {event.startTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{event.venue}, {event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{event.availableSeats} spots left</span>
                        </div>
                      </div>
                      <Button className="w-full mt-auto" asChild>
                        <Link href={`/events/${event.id}`}>View Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground bg-card/30 rounded-xl border border-dashed border-border">
                No featured events available right now.
              </div>
            )}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/events">View all events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works / Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mb-4">Why Choose Eventify</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to discover, register, and experience world-class events, all in one place.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Seamless Discovery",
                description: "Find exactly what you're looking for with our powerful search and categorization tools.",
                icon: Sparkles
              },
              {
                title: "Instant Registration",
                description: "Book your tickets in seconds. Get digital QR codes for quick entry at the venue.",
                icon: Ticket
              },
              {
                title: "Organizer Tools",
                description: "Publish events, track registrations, and manage attendees with our comprehensive dashboard.",
                icon: Users
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 shadow-inner shadow-primary/20">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-primary/10 blur-3xl rounded-full" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-6">Ready to join the experience?</h2>
          <p className="text-xl text-muted-foreground mb-10">Create an account today and start discovering events tailored to your interests.</p>
          <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/25" asChild>
            <Link href="/register">Get Started for Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
