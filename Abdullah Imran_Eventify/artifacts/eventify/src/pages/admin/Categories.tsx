import { useState } from "react";
import { Link } from "wouter";
import { useGetCategories, useCreateCategory, useDeleteCategory } from "@workspace/api-client-react";
import { getGetCategoriesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { FolderTree, LayoutDashboard, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminCategories() {
  const queryClient = useQueryClient();
  const { data: categories, isLoading } = useGetCategories();
  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();

  const [newCategoryName, setNewCategoryName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!newCategoryName.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }

    setIsCreating(true);
    try {
      await createCategory.mutateAsync({ data: { name: newCategoryName.trim() } });
      queryClient.invalidateQueries({ queryKey: getGetCategoriesQueryKey() });
      toast.success("Category created successfully");
      setNewCategoryName("");
    } catch (e: any) {
      toast.error(e.response?.data?.error || "Failed to create category");
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await deleteCategory.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getGetCategoriesQueryKey() });
      toast.success("Category deleted successfully");
    } catch (e: any) {
      toast.error(e.response?.data?.error || "Failed to delete category");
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
            <Link href="/admin/categories"><FolderTree className="mr-3 h-5 w-5" /> Categories</Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        <h1 className="text-3xl font-display font-bold">Category Management</h1>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Create New Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                placeholder="Category name (e.g. Music, Sports, Technology)"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                className="bg-background"
              />
              <Button onClick={handleCreate} disabled={isCreating || !newCategoryName.trim()}>
                <Plus className="mr-2 h-4 w-4" /> Create
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>All Categories ({categories?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : categories && categories.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat.id} className="border-border">
                      <TableCell>{cat.id}</TableCell>
                      <TableCell className="font-medium">{cat.name}</TableCell>
                      <TableCell className="text-muted-foreground font-mono text-sm">{cat.slug}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDelete(cat.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No categories yet. Create one above.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
