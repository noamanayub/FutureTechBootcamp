import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useListCategories, useCreateReport } from '@workspace/api-client-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { MapPin, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

const reportSchema = z.object({
  categoryId: z.coerce.number().min(1, 'Please select a waste category'),
  title: z.string().min(5, 'Title must be at least 5 characters').max(100),
  description: z.string().min(10, 'Please provide more details (min 10 characters)').max(1000),
  imageUrl: z.string().url('Must be a valid image URL').optional().or(z.literal('')),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  area: z.string().min(2, 'Area is required'),
});

type ReportFormValues = z.infer<typeof reportSchema>;

export default function ReportPage() {
  const [, setLocation] = useLocation();
  const { data: categories } = useListCategories();
  const createReport = useCreateReport();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [reportNumber, setReportNumber] = React.useState('');

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      title: '',
      description: '',
      imageUrl: '',
      address: '',
      city: '',
      area: '',
    },
  });

  const onSubmit = (data: ReportFormValues) => {
    createReport.mutate({ data }, {
      onSuccess: (res) => {
        toast.success('Report submitted successfully!');
        setReportNumber(res.reportNumber);
        setIsSuccess(true);
      },
      onError: (err) => {
        toast.error(err?.message || 'Failed to submit report');
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="border-border text-center pt-8 pb-8 shadow-lg">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-display">Report Received!</CardTitle>
              <CardDescription className="text-base mt-2">
                Thank you for contributing to a cleaner environment. Our team will review your submission shortly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-secondary p-4 rounded-xl border border-border">
                <p className="text-sm text-muted-foreground mb-1">Your Tracking Number</p>
                <p className="font-mono text-xl font-bold tracking-wider">{reportNumber}</p>
              </div>
              <div className="flex flex-col gap-3">
                <Button onClick={() => setLocation(`/track?reportNumber=${reportNumber}`)} className="w-full">
                  Track Report
                </Button>
                <Button variant="outline" onClick={() => { setIsSuccess(false); form.reset(); }} className="w-full">
                  Submit Another
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-secondary/30 min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10 text-center">
            <h1 className="font-display text-4xl font-bold mb-4">Report an Issue</h1>
            <p className="text-muted-foreground text-lg">Help us locate and resolve waste management problems in your neighborhood.</p>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="shadow-lg border-border/60">
              <CardContent className="p-6 md:p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    
                    {/* Location Section */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 border-b border-border pb-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold text-lg">Location Details</h2>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>City</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. San Francisco" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="area"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Area / District</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. Mission District" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Specific Address or Landmark</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Near the corner of 16th and Valencia" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Issue Details Section */}
                    <div className="space-y-6 pt-6">
                      <div className="flex items-center gap-2 border-b border-border pb-2">
                        <ImageIcon className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold text-lg">Issue Details</h2>
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="categoryId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Waste Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value?.toString()}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {categories?.data?.map(cat => (
                                  <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Report Title</FormLabel>
                            <FormControl>
                              <Input placeholder="Brief description of the issue" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Detailed Description</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Please provide as much detail as possible to help our team locate and resolve the issue." 
                                className="min-h-[120px] resize-y"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Image URL (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="https://example.com/image.jpg" {...field} />
                            </FormControl>
                            <FormDescription>Link to a photo showing the waste issue.</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 text-base font-semibold"
                      disabled={createReport.isPending}
                    >
                      {createReport.isPending ? 'Submitting...' : 'Submit Report'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}