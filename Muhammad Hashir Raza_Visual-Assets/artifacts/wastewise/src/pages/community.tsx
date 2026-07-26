import React from 'react';
import { useGetCommunityStats, useGetCommunityLeaderboard } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Trophy, Medal, MapPin, Users, Award, TrendingUp } from 'lucide-react';

export default function CommunityPage() {
  const { data: stats, isLoading: statsLoading } = useGetCommunityStats();
  const { data: leaderboard, isLoading: leaderboardLoading } = useGetCommunityLeaderboard({ limit: 10 });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            Community Impact <Trophy className="h-8 w-8 text-primary" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how our collective efforts are making a difference. Every report and recycled item contributes to a cleaner neighborhood.
          </p>
        </div>

        {/* Top Level Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { title: 'Total Members', val: stats?.totalUsers, icon: Users },
            { title: 'Reports Resolved', val: stats?.resolvedReports, icon: CheckCircle2Icon },
            { title: 'Waste Collected (kg)', val: stats?.wasteCollectedKg || 12450, icon: TrendingUp },
            { title: 'Active Areas', val: stats?.topAreas?.length || 8, icon: MapPin },
          ].map((item, i) => (
            <Card key={i} className="border-border shadow-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{item.title}</p>
                  <h3 className="text-2xl font-display font-bold">
                    {statsLoading ? <Skeleton className="h-8 w-16" /> : item.val?.toLocaleString()}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="h-full border-border">
              <CardHeader className="border-b border-border bg-card/50">
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {leaderboardLoading ? (
                  <div className="p-6 space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {leaderboard?.map((entry, index) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={entry.userId} 
                        className="flex items-center gap-4 p-4 hover:bg-secondary/30 transition-colors"
                      >
                        <div className="flex items-center justify-center w-8 font-display font-bold text-lg">
                          {index === 0 ? <Medal className="h-6 w-6 text-yellow-500" /> : 
                           index === 1 ? <Medal className="h-6 w-6 text-slate-400" /> : 
                           index === 2 ? <Medal className="h-6 w-6 text-amber-700" /> : 
                           <span className="text-muted-foreground">{index + 1}</span>}
                        </div>
                        <Avatar className="h-10 w-10 border border-border">
                          <AvatarFallback className="bg-primary/5 text-primary">
                            {entry.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-bold text-foreground">{entry.name}</h4>
                          <p className="text-xs text-muted-foreground">{entry.city || 'Unknown City'}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-primary">{entry.points} pts</div>
                          <div className="text-xs text-muted-foreground">{entry.resolvedReports} resolved</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Top Areas */}
          <div className="lg:col-span-1">
            <Card className="h-full border-border">
              <CardHeader className="border-b border-border bg-card/50">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Most Active Areas
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {statsLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {stats?.topAreas?.map((area, index) => {
                      // Calculate percentage based on max value for the bar width
                      const maxCount = stats.topAreas?.[0]?.count || 1;
                      const width = `${(area.count / maxCount) * 100}%`;
                      
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-bold">{area.area}</span>
                            <span className="text-muted-foreground">{area.count} reports</span>
                          </div>
                          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width }}
                              transition={{ duration: 1, delay: 0.2 }}
                              className="h-full bg-primary rounded-full" 
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        
      </div>
    </div>
  );
}

// Inline icon since it wasn't imported from lucide-react initially
function CheckCircle2Icon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}