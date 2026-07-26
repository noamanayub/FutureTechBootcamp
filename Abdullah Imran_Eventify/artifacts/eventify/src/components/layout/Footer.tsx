import { Sparkles } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">Eventify</span>
        </div>
        
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/events" className="hover:text-foreground transition-colors">Events</Link>
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
        <p>© 2026 Eventify – Smart Event Management System | Developed by Abdullah Imran</p>
      </div>
    </footer>
  );
}
