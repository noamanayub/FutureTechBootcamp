import React, { useState } from 'react';
import { useListRecyclingCenters, useListCategories } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, Search, Phone, Clock, Mail, ExternalLink } from 'lucide-react';

export default function RecyclingCentersPage() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [material, setMaterial] = useState('all');

  const { data: categories } = useListCategories();
  const { data: centersData, isLoading } = useListRecyclingCenters({
    search: search || undefined,
    city: city || undefined,
    materials: material !== 'all' ? material : undefined,
  });

  return (
    <div className="min-h-screen bg-secondary/20 py-12">
      <div className="container mx-auto px-4">
        
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="font-display text-4xl font-bold mb-4">Find Recycling Centers</h1>
          <p className="text-muted-foreground text-lg">
            Locate verified drop-off points for electronics, glass, hazardous materials, and bulk recycling.
          </p>
        </div>

        {/* Filters */}
        <Card className="border-border shadow-sm mb-8">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by name..." 
                  className="pl-9"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Filter by city..." 
                  className="pl-9"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <Select value={material} onValueChange={setMaterial}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Accepted Materials" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Materials</SelectItem>
                  {categories?.data?.map(c => (
                    <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => { setSearch(''); setCity(''); setMaterial('all'); }}>
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))
          ) : centersData?.data?.length === 0 ? (
            <div className="col-span-full py-16 text-center bg-card rounded-xl border border-border">
              <MapPin className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">No centers found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria.</p>
            </div>
          ) : (
            centersData?.data?.map((center) => (
              <Card key={center.id} className="overflow-hidden hover-elevate transition-shadow border-border h-full flex flex-col">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="mb-4 flex-1">
                    <h3 className="font-bold text-xl mb-2">{center.name}</h3>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{center.address}<br/>{center.area ? `${center.area}, ` : ''}{center.city}</span>
                    </div>
                    {center.openingHours && (
                      <div className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{center.openingHours}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Accepted Materials</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {center.acceptedMaterials?.split(',').map((mat, i) => (
                        <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                          {mat.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center gap-4 text-sm mt-auto">
                    {center.phone && (
                      <a href={`tel:${center.phone}`} className="flex items-center gap-1.5 text-primary hover:underline font-medium">
                        <Phone className="h-4 w-4" /> {center.phone}
                      </a>
                    )}
                    {center.email && (
                      <a href={`mailto:${center.email}`} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
                        <Mail className="h-4 w-4" /> Email
                      </a>
                    )}
                    {center.latitude && center.longitude && (
                      <a 
                        href={`https://maps.google.com/?q=${center.latitude},${center.longitude}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1.5 ml-auto text-muted-foreground hover:text-foreground"
                      >
                        <ExternalLink className="h-4 w-4" /> Map
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

      </div>
    </div>
  );
}