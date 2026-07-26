import { Link } from "wouter";
import { useGetUsers, useToggleBlockUser, useUpdateUserRole } from "@workspace/api-client-react";
import { getGetUsersQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, LayoutDashboard, Ban, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminUsers() {
  const queryClient = useQueryClient();
  const { data: users, isLoading } = useGetUsers();
  const toggleBlock = useToggleBlockUser();
  const updateRole = useUpdateUserRole();

  const handleToggleBlock = async (userId: number, currentlyBlocked: boolean) => {
    try {
      await toggleBlock.mutateAsync({ id: userId, data: { isBlocked: !currentlyBlocked } });
      queryClient.invalidateQueries({ queryKey: getGetUsersQueryKey() });
      toast.success(`User ${currentlyBlocked ? 'unblocked' : 'blocked'} successfully`);
    } catch (e) {
      toast.error("Failed to update user status");
    }
  };

  const handleRoleChange = async (userId: number, newRole: 'user' | 'organizer' | 'admin') => {
    if (!confirm(`Are you sure you want to change this user's role to ${newRole}?`)) return;
    
    try {
      await updateRole.mutateAsync({ id: userId, data: { role: newRole } });
      queryClient.invalidateQueries({ queryKey: getGetUsersQueryKey() });
      toast.success("User role updated successfully");
    } catch (e) {
      toast.error("Failed to update user role");
    }
  };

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
            <Link href="/admin/users"><Users className="mr-3 h-5 w-5" /> Users</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        <h1 className="text-3xl font-display font-bold">User Management</h1>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>All Users ({users?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : users && users.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="border-border">
                      <TableCell className="font-medium">{user.fullName}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'admin' ? 'default' : 'outline'} className={
                          user.role === 'organizer' ? 'border-blue-500/50 text-blue-500' : ''
                        }>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {user.isBlocked ? (
                          <Badge variant="destructive">Blocked</Badge>
                        ) : (
                          <Badge variant="outline" className="border-green-500/50 text-green-500">Active</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">Actions</Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleToggleBlock(user.id, user.isBlocked)}>
                              {user.isBlocked ? 'Unblock User' : 'Block User'}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'user')}>
                              Set as User
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'organizer')}>
                              Set as Organizer
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'admin')}>
                              Set as Admin
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No users found.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
