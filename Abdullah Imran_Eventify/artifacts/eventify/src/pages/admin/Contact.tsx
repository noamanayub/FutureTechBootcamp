import { Link } from "wouter";
import { useGetContactMessages } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquare, LayoutDashboard } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function AdminContact() {
  const { data: messages, isLoading } = useGetContactMessages();

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="sticky top-24 space-y-2">
          <div className="px-4 pb-4">
            <h2 className="text-xl font-display font-bold">Admin Panel</h2>
          </div>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" asChild>
            <Link href="/admin"><LayoutDashboard className="mr-3 h-5 w-5" /> Overview</Link>
          </Button>
          <Button variant="secondary" className="w-full justify-start font-medium" asChild>
            <Link href="/admin/contact"><MessageSquare className="mr-3 h-5 w-5" /> Contact Messages</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        <h1 className="text-3xl font-display font-bold">Contact Messages</h1>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>All Messages ({messages?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : messages && messages.length > 0 ? (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="bg-muted/30 rounded-lg p-4 border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold">{msg.name}</div>
                        <div className="text-sm text-muted-foreground">{msg.email}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{formatDate(msg.createdAt)}</div>
                    </div>
                    <div className="font-semibold text-sm mb-2">{msg.subject}</div>
                    <div className="text-sm text-muted-foreground">{msg.message}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No contact messages yet.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
