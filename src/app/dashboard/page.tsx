"use client";

import { Toaster, toast } from "sonner";
import { useState } from "react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc-client";
import { Plus, Edit, Trash2, Eye, Calendar, Clock } from "lucide-react";

export default function DashboardPage() {
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDescription, setNewCategoryDescription] = useState("");

  // Fetch data
  const { data: posts, refetch: refetchPosts } =
    trpc.posts.getAllForAdmin.useQuery({
      limit: 20,
      offset: 0,
    });

  const { data: categories, refetch: refetchCategories } =
    trpc.categories.getAll.useQuery();

  // Mutations
  const createCategory = trpc.categories.create.useMutation({
    onSuccess: () => {
      setNewCategoryName("");
      setNewCategoryDescription("");
      setShowCategoryForm(false);
      refetchCategories();
      toast.success("Category created successfully!");
    },
    onError: (error) => {
      toast.error(`Error creating category: ${error.message}`);
    },
  });

  const deletePost = trpc.posts.delete.useMutation({
    onSuccess: () => {
      refetchPosts();
      toast.success("Post deleted successfully!");
    },
    onError: (error) => {
      toast.error(`Error deleting post: ${error.message}`);
    },
  });

  const deleteCategory = trpc.categories.delete.useMutation({
    onSuccess: () => {
      refetchCategories();
      toast.success("Category deleted successfully!");
    },
    onError: (error) => {
      toast.error(`Error deleting category: ${error.message}`);
    },
  });

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      alert("Please enter a category name");
      return;
    }
    createCategory.mutate({
      name: newCategoryName.trim(),
      description: newCategoryDescription.trim() || undefined,
    });
  };

  const handleDeletePost = (postId: string) => {
    toast("Are you sure you want to delete this post?", {
      action: {
        label: "Delete",
        onClick: () => deletePost.mutate({ id: postId }),
      },
      cancel: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });
  };

  const handleDeleteCategory = (categoryId: string) => {
    toast("Are you sure you want to delete this category?", {
      description: "This action cannot be undone. This will fail if the category is assigned to any posts.",
      action: {
        label: "Delete",
        onClick: () => deleteCategory.mutate({ id: categoryId }),
      },
    });
  };

  const formatDate = (date: string | Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(date));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster richColors />
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <Button asChild>
            <Link href="/dashboard/new">
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Posts Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Posts</CardTitle>
              </CardHeader>
              <CardContent>
                {posts && posts.length > 0 ? (
                  <div className="space-y-4">
                    {posts.map((post) => (
                      <div
                        key={post.id}
                        className="border rounded-lg p-4 hover:bg-gray-50"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-2">
                              <Link
                                href={`/blog/${post.slug}`}
                                className="hover:text-blue-600"
                              >
                                {post.title}
                              </Link>
                            </h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {post.content.substring(0, 150)}...
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(post.createdAt)}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>
                                  {Math.ceil(
                                    post.content.split(/\s+/).length / 200
                                  )}{" "}
                                  min read
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <Badge
                                variant={
                                  post.published ? "default" : "secondary"
                                }
                              >
                                {post.published ? "Published" : "Draft"}
                              </Badge>
                              {post.categories.map((category) => (
                                <Badge key={category.id} variant="outline">
                                  {category.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/blog/${post.slug}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/dashboard/edit/${post.id}`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeletePost(post.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">No posts yet.</p>
                    <Button asChild>
                      <Link href="/dashboard/new">Create Your First Post</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Categories Section */}
          <div>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Categories</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCategoryForm(!showCategoryForm)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Category Form */}
                {showCategoryForm && (
                  <form
                    onSubmit={handleCreateCategory}
                    className="mb-6 p-4 border rounded-lg bg-gray-50"
                  >
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="categoryName">Name</Label>
                        <Input
                          id="categoryName"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          placeholder="Category name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="categoryDescription">
                          Description (optional)
                        </Label>
                        <Textarea
                          id="categoryDescription"
                          value={newCategoryDescription}
                          onChange={(e) =>
                            setNewCategoryDescription(e.target.value)
                          }
                          placeholder="Category description"
                          rows={2}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={createCategory.isPending}
                        >
                          {createCategory.isPending ? "Creating..." : "Create"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setShowCategoryForm(false);
                            setNewCategoryName("");
                            setNewCategoryDescription("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Categories List */}
                {categories && categories.length > 0 ? (
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{category.name}</h4>
                          {category.description && (
                            <p className="text-sm text-gray-600">
                              {category.description}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-600 text-sm">No categories yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
