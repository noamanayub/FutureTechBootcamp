import { useState, useMemo } from "react";
import { Link } from "wouter";
import { useGetEvents, useGetCategories, GetEventsSortBy } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, MapPin, Users, Ticket, FilterX } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [category, setCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<GetEventsSortBy>("newest");
  
  const { data: categories } = useGetCategories();
  
  const queryParams = useMemo(() => {
    const params: any = { sortBy };
    if (debouncedSearch) params.search = debouncedSearch;
    if (category !== "all") params.category = category;
    return params;
  }, [debouncedSearch, category, sortBy]);

  const { data, isLoading } = useGetEvents(queryParams, {
    query: {
      queryKey: ["/api/events", queryParams] as any
    }
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setSortBy("newest");
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-7xl">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Explore Events</h1>
          <p className="text-muted-foreground">Find and book tickets for the best events around.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-xl p-5 space-y-6 sticky top-24">
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Search className="h-4 w-4" /> Search
              </h3>
              <Input
                placeholder="Search events, venues..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-background"
              />
            </div>

            <div>
              <h3 className="font-semibold mb-3">Category</h3>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full bg-background">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.slug}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Sort By</h3>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as GetEventsSortBy)}>
                <SelectTrigger className="w-full bg-background">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {(search || category !== "all" || sortBy !== "newest") && (
              <Button variant="ghost" className="w-full text-muted-foreground" onClick={clearFilters}>
                <FilterX className="mr-2 h-4 w-4" /> Clear Filters
              </Button>
            )}
          </div>
        </div>

        {/* Events Grid */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <Card key={i} className="overflow-hidden border-border/50">
                  <Skeleton className="h-48 w-full rounded-none" />
                  <CardContent className="p-6">
                    <Skeleton className="h-4 w-24 mb-4" />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3 mb-6" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : data?.events.length ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {data.events.map((event) => (
                  <Card key={event.id} className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-colors flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-muted">
                      {event.imageUrl ? (
                        <img 
                          src={event.imageUrl} 
                          alt={event.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-secondary">
                          <Ticket className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-background/80 backdrop-blur text-foreground border-none shadow-sm">
                          {event.categoryName || "General"}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="font-display font-bold text-lg line-clamp-2 leading-tight">{event.title}</h3>
                        <div className="text-primary font-bold whitespace-nowrap bg-primary/10 px-2 py-1 rounded-md text-sm">
                          {event.ticketPrice === 0 ? "Free" : formatCurrency(event.ticketPrice)}
                        </div>
                      </div>
                      <div className="space-y-2.5 text-sm text-muted-foreground mb-6 flex-1">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 shrink-0 text-primary/70" />
                          <span className="truncate">{formatDate(event.date)} • {event.startTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 shrink-0 text-primary/70" />
                          <span className="truncate">{event.venue}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 shrink-0 text-primary/70" />
                          <span>{event.availableSeats} spots left</span>
                        </div>
                      </div>
                      <Button className="w-full mt-auto" asChild>
                        <Link href={`/events/${event.id}`}>View Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Pagination info */}
              <div className="mt-8 text-center text-sm text-muted-foreground">
                Showing {data.events.length} of {data.total} events
              </div>
            </>
          ) : (
            <div className="text-center py-24 bg-card/30 rounded-xl border border-dashed border-border">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">No events found</h3>
              <p className="text-muted-foreground mb-6">We couldn't find any events matching your current filters.</p>
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
