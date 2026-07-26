import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { useGetPublicStats, useGetRecentReports, useListCategories } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight, Leaf, ShieldCheck, MapPin, Recycle, Users, Activity, Droplet } from 'lucide-react';
import { format } from 'date-fns';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function HomePage() {
  const { data: stats, isLoading: statsLoading } = useGetPublicStats();
  const { data: recentReports, isLoading: reportsLoading } = useGetRecentReports({ limit: 4 });
  const { data: categoriesData, isLoading: categoriesLoading } = useListCategories();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                Building cleaner communities together
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
                Intelligence for a <span className="text-primary">greener</span> tomorrow.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                A premium civic platform to report waste issues, track collection schedules, and measure your neighborhood's environmental impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/report">
                  <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20">
                    Report an Issue
                  </Button>
                </Link>
                <Link href="/map">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
                    View Waste Map
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
            {[
              { label: 'Reports Resolved', value: stats?.resolvedReports, icon: ShieldCheck },
              { label: 'Active Members', value: stats?.activeCommunityMembers, icon: Users },
              { label: 'Total Reports', value: stats?.totalReports, icon: Activity },
              { label: 'Recycling Centers', value: stats?.recyclingCenters, icon: Recycle }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center px-4"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-3xl font-bold font-display text-foreground mb-1">
                  {statsLoading ? <Skeleton className="h-8 w-16" /> : (stat.value || 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How WasteWise Works</h2>
            <p className="text-muted-foreground">Four simple steps to a cleaner, more sustainable community.</p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { step: '01', title: 'Spot It', desc: 'Find an illegal dump or overflowing bin in your area.' },
              { step: '02', title: 'Report It', desc: 'Snap a photo and submit the location using our simple form.' },
              { step: '03', title: 'We Fix It', desc: 'Our team verifies and assigns the issue to local authorities.' },
              { step: '04', title: 'Track It', desc: 'Get notified when the issue is successfully resolved.' }
            ].map((item, i) => (
              <motion.div variants={fadeInUp} key={i} className="relative">
                <div className="bg-card border border-border p-6 rounded-2xl h-full shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-5xl font-display font-black text-primary/10 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border"></div>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-card/50 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Waste Categories</h2>
              <p className="text-muted-foreground">We categorize reports to ensure the right team handles the specific type of waste safely and efficiently.</p>
            </div>
            <Link href="/report" className="hidden md:flex text-primary hover:text-primary/80 font-medium items-center gap-1 mt-4">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoriesLoading ? (
              Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
            ) : (
              categoriesData?.data?.slice(0, 6).map((category, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  key={category.id} 
                  className="bg-background border border-border p-6 rounded-2xl flex items-start gap-4"
                >
                  <div className="bg-secondary p-3 rounded-xl">
                    <Recycle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Recent Verified Reports */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Impact in Action</h2>
            <p className="text-muted-foreground">See the recent environmental issues identified and resolved by our community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportsLoading ? (
              Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)
            ) : (
              recentReports?.map((report, i) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={report.id}
                >
                  <Card className="overflow-hidden h-full flex flex-col hover-elevate">
                    <div className="h-40 bg-muted relative">
                      {report.imageUrl ? (
                        <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-secondary">
                          <MapPin className="h-8 w-8 text-muted-foreground/30" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium border border-border shadow-sm">
                        {report.status.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <div className="text-xs text-primary font-medium mb-2">{report.categoryName}</div>
                      <h3 className="font-bold mb-2 line-clamp-1">{report.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-auto">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="truncate">{report.area}, {report.city}</span>
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
          
          <div className="text-center mt-10">
            <Link href="/map">
              <Button variant="outline" className="rounded-full">Explore the Map</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to make a difference?</h2>
            <p className="text-primary-foreground/80 text-lg mb-10">
              Join thousands of responsible citizens who are actively working to keep our environment clean, safe, and beautiful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="h-12 px-8 text-base text-primary font-bold">
                  Join the Community
                </Button>
              </Link>
              <Link href="/report">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  Report Waste Anonymously
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}