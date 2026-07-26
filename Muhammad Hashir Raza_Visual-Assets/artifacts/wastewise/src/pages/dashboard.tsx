import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { ProtectedRoute } from '@/components/layout/protected-route';
import { useListMyReports, useListNotifications } from '@workspace/api-client-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'wouter';
import { Activity, Clock, CheckCircle2, AlertCircle, Plus, Map, Bell } from 'lucide-react';
import { format } from 'date-fns';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  
  const { data: reportsData, isLoading: reportsLoading } = useListMyReports({ limit: 10 });
  const { data: notifsData, isLoading: notifsLoading } = useListNotifications();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'in_progress': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400';
      case 'assigned': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400';
      case 'under_review': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400';
    }
  };

  return (
    <div className="min-h-screen bg-secondary/20 py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p className="text-muted-foreground mt-1">Here's your environmental impact summary.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/report">
              <Button className="gap-2"><Plus className="h-4 w-4" /> New Report</Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">{user?.totalReports || 0}</h3>
              <p className="text-sm text-muted-foreground font-medium">Total Reports</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">{user?.resolvedReports || 0}</h3>
              <p className="text-sm text-muted-foreground font-medium">Resolved Issues</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">
                {((user?.totalReports || 0) - (user?.resolvedReports || 0))}
              </h3>
              <p className="text-sm text-muted-foreground font-medium">Pending Review</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Map className="h-5 w-5 text-blue-600" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">{user?.city || '-'}</h3>
              <p className="text-sm text-muted-foreground font-medium">Your City</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Reports */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" /> My Recent Reports
            </h2>
            
            <div className="space-y-4">
              {reportsLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)
              ) : reportsData?.data?.length === 0 ? (
                <Card className="border-dashed bg-transparent border-2">
                  <CardContent className="p-10 text-center">
                    <Activity className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground mb-4">You haven't submitted any reports yet.</p>
                    <Link href="/report">
                      <Button variant="outline">Create First Report</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                reportsData?.data?.map((report) => (
                  <Card key={report.id} className="overflow-hidden hover-elevate transition-shadow">
                    <div className="flex flex-col sm:flex-row">
                      {report.imageUrl && (
                        <div className="w-full sm:w-48 h-32 sm:h-auto bg-muted shrink-0">
                          <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <CardContent className="p-5 flex-1 flex flex-col justify-center">
                        <div className="flex justify-between items-start mb-2">
                          <div className={`px-2.5 py-1 rounded text-xs font-bold uppercase border ${getStatusColor(report.status)}`}>
                            {report.status.replace('_', ' ')}
                          </div>
                          <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                            {report.reportNumber}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg mb-1 line-clamp-1">{report.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{report.address}, {report.area}</p>
                        
                        <div className="flex justify-between items-center mt-auto pt-3 border-t border-border/50">
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(report.createdAt), 'MMM d, yyyy h:mm a')}
                          </span>
                          <Link href={`/track?reportNumber=${report.reportNumber}`} className="text-sm font-medium text-primary hover:underline">
                            Track Status
                          </Link>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Notifications */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" /> Notifications
            </h2>
            
            <Card>
              <CardContent className="p-0 divide-y divide-border">
                {notifsLoading ? (
                  <div className="p-4 space-y-4">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                ) : notifsData?.data?.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No new notifications
                  </div>
                ) : (
                  notifsData?.data?.slice(0, 5).map((notif) => (
                    <div key={notif.id} className={`p-4 ${notif.isRead ? 'opacity-70' : 'bg-primary/5'}`}>
                      <div className="flex gap-3">
                        <div className="mt-0.5 shrink-0">
                          {notif.type === 'status_update' ? <Activity className="h-4 w-4 text-blue-500" /> :
                           notif.type === 'resolved' ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> :
                           <AlertCircle className="h-4 w-4 text-primary" />}
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-0.5">{notif.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{notif.message}</p>
                          <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                            {format(new Date(notif.createdAt), 'MMM d')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
          
        </div>
      </div>
    </div>
  );
}