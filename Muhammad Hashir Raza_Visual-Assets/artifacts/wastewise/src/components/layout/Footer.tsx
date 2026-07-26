import React from 'react';
import { Link } from 'wouter';
import { Leaf, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1.5 rounded-lg">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">WasteWise</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              A premium civic-tech platform for communities to manage waste, track recycling, and celebrate environmental impact together.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/report" className="hover:text-primary transition-colors">Report an Issue</Link></li>
              <li><Link href="/map" className="hover:text-primary transition-colors">Waste Map</Link></li>
              <li><Link href="/schedule" className="hover:text-primary transition-colors">Collection Schedule</Link></li>
              <li><Link href="/track" className="hover:text-primary transition-colors">Track Report</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/recycling-guide" className="hover:text-primary transition-colors">Recycling Guide</Link></li>
              <li><Link href="/recycling-centers" className="hover:text-primary transition-colors">Centers Directory</Link></li>
              <li><Link href="/community" className="hover:text-primary transition-colors">Community Impact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © 2026 WasteWise – Smart Waste Management System
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            Developed by <span className="font-medium text-foreground">Muhammad Hashir Raza</span>
          </p>
        </div>
      </div>
    </footer>
  );
}