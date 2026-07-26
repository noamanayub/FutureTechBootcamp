import React, { useState } from 'react';
import { useListReports, useListCategories } from '@workspace/api-client-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, Search, Filter, Compass } from 'lucide-react';
import { format } from 'date-fns';

export default function MapPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');

  const { data: categories } = useListCategories();
  const { data: reportsData, isLoading } = useListReports({
    limit: 50,
    search: search || undefined,
    category: category !== 'all' ? category : undefined,
    status: status !== 'all' ? status : undefined,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'in_progress': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400';
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-card border-b border-border z-10 sticky top-16 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-primary" />
              <h1 className="font-display text-2xl font-bold">Waste Map Viewer</h1>
            </div>
            
            <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search city or area..." 
                  className="pl-9"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories?.data?.map(c => (
                    <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-secondary/30 relative">
        {/* Subtle grid background to look like a map board */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-xl bg-card border border-border" />
              ))
            ) : reportsData?.data?.length === 0 ? (
              <div className="col-span-full py-20 text-center bg-card rounded-xl border border-border">
                <MapPin className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-1">No reports found</h3>
                <p className="text-muted-foreground">Try adjusting your filters to see more results on the map.</p>
                <Button variant="outline" className="mt-4" onClick={() => {setSearch(''); setCategory('all'); setStatus('all');}}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              reportsData?.data?.map((report) => (
                <Card key={report.id} className="overflow-hidden hover-elevate shadow-sm transition-shadow">
                  {report.imageUrl ? (
                    <div className="h-32 bg-muted relative overflow-hidden">
                      <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getStatusColor(report.status)}`}>
                        {report.status.replace('_', ' ')}
                      </div>
                    </div>
                  ) : (
                    <div className="h-32 bg-primary/5 flex flex-col items-center justify-center relative border-b border-border/50">
                      <MapPin className="h-8 w-8 text-primary/40 mb-2" />
                      <div className="text-xs font-mono text-muted-foreground">
                        {report.latitude ? `${report.latitude.toFixed(4)}, ${report.longitude?.toFixed(4)}` : 'Location verified'}
                      </div>
                      <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getStatusColor(report.status)}`}>
                        {report.status.replace('_', ' ')}
                      </div>
                    </div>
                  )}
                  <CardContent className="p-4">
                    <div className="text-xs font-medium text-primary mb-1">{report.categoryName}</div>
                    <h3 className="font-bold text-base leading-tight mb-2 line-clamp-1" title={report.title}>{report.title}</h3>
                    <div className="text-sm text-muted-foreground flex items-start gap-1.5 mb-3">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{report.address}, {report.area}, {report.city}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                      <span className="font-mono">#{report.reportNumber}</span>
                      <span>{format(new Date(report.createdAt), 'MMM d, yyyy')}</span>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}