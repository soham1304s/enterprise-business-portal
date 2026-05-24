"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Plus } from "lucide-react";
import api from "@/services/api";

export default function AdminBlogCMSPage() {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    coverImage: "",
    published: false,
  });

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ 
      ...formData, 
      title: e.target.value,
      slug: generateSlug(e.target.value)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    
    try {
      await api.post("/blog", formData);
      setSuccess(true);
      setFormData({ title: "", slug: "", content: "", coverImage: "", published: false });
    } catch (error) {
      console.error("Failed to create post", error);
      alert("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== "SUPER_ADMIN") {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <ShieldCheck className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold">Access Denied</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Blog CMS</h1>
        <p className="text-muted-foreground mt-1">
          Create and publish new articles to the public blog.
        </p>
      </div>

      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle>New Article</CardTitle>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-6 p-4 bg-green-500/10 text-green-600 rounded-xl border border-green-500/20 font-medium">
              Blog post published successfully!
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Article Title</Label>
              <Input 
                id="title" 
                value={formData.title} 
                onChange={handleTitleChange} 
                required 
                placeholder="The Future of Enterprise SaaS"
                className="text-lg py-6"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="slug">URL Slug</Label>
              <Input 
                id="slug" 
                value={formData.slug} 
                onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                required 
                className="font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverImage">Cover Image URL</Label>
              <Input 
                id="coverImage" 
                value={formData.coverImage} 
                onChange={(e) => setFormData({...formData, coverImage: e.target.value})} 
                placeholder="https://images.unsplash.com/photo-..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">HTML Content</Label>
              <textarea 
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                required
                rows={12}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 font-mono"
                placeholder="<h1>Heading</h1><p>Start writing your article here...</p>"
              />
              <p className="text-xs text-muted-foreground">Supports raw HTML for rich formatting.</p>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <Switch 
                  id="published" 
                  checked={formData.published} 
                  onCheckedChange={(c) => setFormData({...formData, published: c})} 
                />
                <Label htmlFor="published" className="cursor-pointer">Publish immediately</Label>
              </div>
              
              <Button type="submit" disabled={loading} className="gap-2">
                <Plus className="w-4 h-4" /> {loading ? "Saving..." : "Create Post"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
