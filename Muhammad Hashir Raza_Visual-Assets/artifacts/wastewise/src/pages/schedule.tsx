import React, { useState } from 'react';
import { useListSchedules, useListCategories } from '@workspace/api-client-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar as CalendarIcon, Clock, MapPin, Truck, RefreshCw, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SchedulePage() {
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [wasteType, setWasteType] = useState('all');

  const { data: categories } = useListCategories();
  
  // Debounce inputs could be added, but for now we'll just pass them
  const { data: schedules, isLoading } = useListSchedules({
    city: city || undefined,
    area: area || undefined,
    wasteType: wasteType !== 'all' ? wasteType : undefined,
  });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Collection Schedules</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find out when waste collection trucks will be in your area. Filter by location and waste type to get the exact schedule.
            </p>
          </div>

          <Card className="border-border shadow-md mb-10 overflow-visible z-10 relative">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="text-sm font-medium mb-1.5 block text-foreground">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="e.g. Springfield" 
                      className="pl-9"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Area / Neighborhood</label>
                  <Input 
                    placeholder="e.g. Downtown" 
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>
                <div className="flex-1 w-full">
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Waste Type</label>
                  <Select value={wasteType} onValueChange={setWasteType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {categories?.data?.map(c => (
                        <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full md:w-auto h-10 px-8" onClick={() => {
                  setCity(''); setArea(''); setWasteType('all');
                }}>
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-48 rounded-xl" />
              ))
            ) : schedules?.data?.length === 0 ? (
              <div className="col-span-full py-20 text-center">
                <Truck className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">No schedules found</h3>
                <p className="text-muted-foreground">We couldn't find any collection schedules matching your criteria.</p>
              </div>
            ) : (
              schedules?.data?.map((schedule, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={schedule.id}
                >
                  <Card className="h-full border border-border/60 hover-elevate transition-shadow overflow-hidden group">
                    <div className="h-2 bg-primary/20 group-hover:bg-primary transition-colors" />
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="text-xs font-bold tracking-wider text-primary uppercase mb-1 flex items-center gap-1.5">
                            <Truck className="h-3.5 w-3.5" />
                            {schedule.wasteType}
                          </div>
                          <h3 className="font-bold text-lg leading-tight">{schedule.area}</h3>
                          <p className="text-sm text-muted-foreground">{schedule.city}</p>
                        </div>
                        <div className="bg-secondary p-2 rounded-lg text-center min-w-16">
                          <span className="block text-[10px] uppercase font-bold text-muted-foreground">Day</span>
                          <span className="block font-display font-bold text-foreground">{schedule.collectionDay.substring(0,3)}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3 pt-4 border-t border-border/50">
                        <div className="flex items-center gap-3 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{schedule.collectionTime}</span>
                        </div>
                        {schedule.frequency && (
                          <div className="flex items-center gap-3 text-sm">
                            <RefreshCw className="h-4 w-4 text-muted-foreground" />
                            <span>{schedule.frequency}</span>
                          </div>
                        )}
                        {schedule.notes && (
                          <div className="flex items-start gap-3 text-sm text-muted-foreground bg-muted/50 p-2.5 rounded-md mt-2">
                            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                            <span className="text-xs">{schedule.notes}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}