import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { Sparkles, Users, Calendar, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col pb-24">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-muted/30 border-b border-border text-center px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">About Eventify</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We're building the future of event management, making it seamless for organizers to create and attendees to experience.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold mb-6">Our Mission</h2>
            <div className="prose prose-invert max-w-none text-muted-foreground">
              <p>
                Eventify was created with a simple premise: bringing people together shouldn't be difficult. Whether it's a massive tech conference, an intimate workshop, or a local community gathering, the tools to manage it should fade into the background.
              </p>
              <p>
                We provide a comprehensive, end-to-end platform that handles the complexities of ticketing, registration tracking, and event promotion so organizers can focus on what actually matters: delivering incredible experiences.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Developed with Passion</h3>
                  <p className="text-sm text-muted-foreground">University Semester Project</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6">
                Eventify is a full-stack Smart Event Management System developed by <strong className="text-foreground">Abdullah Imran</strong>. It demonstrates modern web development practices, featuring secure authentication, real-time dashboards, and a beautiful user interface.
              </p>
              <Button asChild className="w-full">
                <Link href="/events">Explore the Platform</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card/50 border border-border rounded-xl p-6">
              <Users className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">For Attendees</h3>
              <p className="text-muted-foreground">Discover events matching your interests. Seamless checkout, digital tickets, and an easy-to-use dashboard to manage all your upcoming experiences.</p>
            </div>
            <div className="bg-card/50 border border-border rounded-xl p-6">
              <Calendar className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">For Organizers</h3>
              <p className="text-muted-foreground">Create rich event pages, manage ticket inventory, track real-time registration stats, and communicate with your participants effectively.</p>
            </div>
            <div className="bg-card/50 border border-border rounded-xl p-6">
              <ShieldCheck className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">For Admins</h3>
              <p className="text-muted-foreground">Comprehensive oversight tools to moderate users, approve high-quality events, manage categories, and keep the platform running smoothly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
