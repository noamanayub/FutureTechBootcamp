import React from 'react';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { useTrackReport, getTrackReportQueryKey } from '@workspace/api-client-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, MapPin, Calendar, Clock, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const trackSchema = z.object({
  reportNumber: z.string().min(1, 'Report number is required'),
  email: z.string().email('Valid email is required'),
});

type TrackFormValues = z.infer<typeof trackSchema>;

const statusConfig: Record<string, { color: string, label: string, icon: React.ElementType }> = {
  pending: { color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30', label: 'Received', icon: Clock },
  under_review: { color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30', label: 'Under Review', icon: Search },
  assigned: { color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30', label: 'Assigned to Team', icon: ArrowRight },
  in_progress: { color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30', label: 'In Progress', icon: Loader2 },
  resolved: { color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30', label: 'Resolved', icon: CheckCircle2 },
  rejected: { color: 'text-red-600 bg-red-100 dark:bg-red-900/30', label: 'Rejected', icon: AlertCircle },
};

export default function TrackPage() {
  const [params, setParams] = React.useState<{reportNumber: string, email: string} | null>(null);

  const form = useForm<TrackFormValues>({
    resolver: zodResolver(trackSchema),
    defaultValues: {
      reportNumber: '',
      email: '',
    },
  });

  // Read from query params if any
  React.useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const rn = searchParams.get('reportNumber');
    if (rn) {
      form.setValue('reportNumber', rn);
    }
  }, [form]);

  const { data: trackData, isLoading, isError, error } = useTrackReport(
    params || { reportNumber: '', email: '' }, 
    {
      query: {
        enabled: !!params,
        retry: false
      }
    }
  );

  const onSubmit = (data: TrackFormValues) => {
    setParams(data);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Track Your Report</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Enter your tracking number and email address to check the real-time status of your waste report.
            </p>
          </div>

          <Card className="border-border shadow-sm mb-12">
            <CardContent className="p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col md:flex-row gap-4 items-end">
                  <FormField
                    control={form.control}
                    name="reportNumber"
                    render={({ field }) => (
                      <FormItem className="flex-1 w-full">
                        <FormLabel>Tracking Number</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. WW-2026-1045" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="flex-1 w-full">
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Your email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full md:w-auto h-10 px-8" disabled={isLoading}>
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Track Status'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {isError && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-xl text-center">
                <AlertCircle className="h-6 w-6 mx-auto mb-2" />
                <p className="font-medium">Report not found or email doesn't match.</p>
                <p className="text-sm opacity-80 mt-1">Please check your details and try again.</p>
              </div>
            </motion.div>
          )}

          {trackData && !isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="md:col-span-1 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Report Details</h3>
                  <div className="bg-card border border-border p-5 rounded-xl">
                    <h4 className="font-bold text-lg mb-4">{trackData.report.title}</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                        <span>{trackData.report.address}<br/>{trackData.report.area}, {trackData.report.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4 shrink-0" />
                        <span>{format(new Date(trackData.report.createdAt), 'MMM d, yyyy')}</span>
                      </div>
                      <div className="pt-3 mt-3 border-t border-border">
                        <span className="inline-flex px-2 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground">
                          {trackData.report.categoryName}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-4">Timeline</h3>
                <div className="bg-card border border-border p-6 rounded-xl">
                  <div className="relative border-l-2 border-border ml-3 md:ml-4 space-y-8">
                    {trackData.timeline.map((entry, index) => {
                      const isLatest = index === 0;
                      const config = statusConfig[entry.status] || statusConfig.pending;
                      const Icon = config.icon;
                      
                      return (
                        <div key={entry.id} className="relative pl-6 md:pl-8">
                          <div className={`absolute -left-[11px] md:-left-[13px] top-1 h-5 w-5 md:h-6 md:w-6 rounded-full border-4 border-card flex items-center justify-center ${isLatest ? config.color : 'bg-muted text-muted-foreground'}`}>
                            {isLatest && <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-current"></span>}
                          </div>
                          <div className={isLatest ? '' : 'opacity-60'}>
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-1">
                              <h4 className={`font-bold ${isLatest ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {config.label}
                              </h4>
                              <span className="text-xs text-muted-foreground">
                                {format(new Date(entry.createdAt), 'MMM d, h:mm a')}
                              </span>
                            </div>
                            {entry.note && (
                              <p className="text-sm text-muted-foreground mt-1 bg-secondary/50 p-3 rounded-lg">
                                {entry.note}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}