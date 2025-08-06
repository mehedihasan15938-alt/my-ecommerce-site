
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Upload, PlusCircle, Trash } from "lucide-react";

const bannerSchema = z.object({
  title: z.string().min(1, "Banner title is required"),
  image: z.string().url("Image URL is required").optional(),
});

type BannerFormValues = z.infer<typeof bannerSchema>;

const initialBanners = Array.from({ length: 20 }, (_, i) => ({
    id: `banner-${i + 1}`, 
    title: `Banner Ad ${i + 1}`, 
    imageUrl: 'https://placehold.co/1200x400.png' 
}));


const BANNERS_STORAGE_KEY = 'barakha-shop-banners';

export default function AdminBannersPage() {
  const { toast } = useToast();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [banners, setBanners] = useState<{id: string, title: string, imageUrl: string}[]>([]);

  useEffect(() => {
    try {
      const storedBanners = localStorage.getItem(BANNERS_STORAGE_KEY);
      if (storedBanners) {
        const parsedBanners = JSON.parse(storedBanners);
        if (parsedBanners.length > 0) {
            setBanners(parsedBanners);
            return;
        }
      }
      setBanners(initialBanners);
    } catch (error) {
        console.error("Failed to parse banners from localStorage", error);
        setBanners(initialBanners);
    }
  }, []);

  const updateBanners = (newBanners: {id: string, title: string, imageUrl: string}[]) => {
      setBanners(newBanners);
      localStorage.setItem(BANNERS_STORAGE_KEY, JSON.stringify(newBanners));
      window.dispatchEvent(new Event('storage'));
  }


  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setImageFile(event.target.files[0]);
    }
  };

  const onSubmit = async (data: BannerFormValues) => {
    if (!imageFile) {
        toast({
            title: "No Image Selected",
            description: "Please select an image file to upload.",
            variant: "destructive",
        });
        return;
    }

    setIsUploading(true);
    let imageUrl = '';

    try {
      const filePath = `banners/${Date.now()}_${imageFile.name}`;
      const { data: uploadData, error } = await supabase.storage
        .from('banners')
        .upload(filePath, imageFile);

      if (error) {
        throw error;
      }

      const { data: urlData } = supabase.storage
        .from('banners')
        .getPublicUrl(filePath);
      
      imageUrl = urlData.publicUrl;

    } catch (error: any) {
      console.error("Image upload failed:", error);
      let description = "An unexpected error occurred. Please try again.";
      if (error.message && (error.message.includes('security policy') || error.message.includes('new row violates'))) {
          description = "You do not have permission to upload. Please check your Supabase Storage RLS policies for the 'banners' bucket to ensure authenticated users can insert objects."
      }
      toast({
        title: "Image Upload Failed",
        description: description,
        variant: "destructive",
      });
      setIsUploading(false);
      return;
    }
    
    const newBanner = {
        id: `banner_${Date.now()}`,
        title: data.title,
        imageUrl: imageUrl,
    };

    updateBanners([newBanner, ...banners]);

    setIsUploading(false);
    toast({
      title: "Banner Added",
      description: `The banner "${data.title}" has been successfully added.`,
    });
    form.reset({ title: ''});
    setImageFile(null);
  };
  
  const deleteBanner = (bannerId: string) => {
    // In a real app, you would also delete this from your database and storage.
    const updatedBanners = banners.filter(b => b.id !== bannerId);
    updateBanners(updatedBanners);
    toast({
      title: "Banner Deleted",
      description: "The banner has been removed.",
    });
  }


  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Add New Banner</CardTitle>
            <CardDescription>Fill in the details below to add a new banner to your homepage carousel.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="title">Banner Title</Label>
                <Input id="title" type="text" {...form.register("title")} placeholder="e.g. Summer Sale" />
                {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
              </div>

              <div className="grid gap-3">
                <Label>Banner Image (Recommended size: 1200x400)</Label>
                <div className="flex items-center gap-4">
                    <Input id="image-upload" type="file" onChange={handleImageChange} className="hidden" accept="image/*" />
                    <Label htmlFor="image-upload" className="cursor-pointer flex items-center gap-2 border rounded-md p-2 hover:bg-muted">
                        <Upload className="h-4 w-4" />
                        <span>{imageFile ? "Change image" : "Upload image"}</span>
                    </Label>
                    {imageFile && <p className="text-sm text-muted-foreground">{imageFile.name}</p>}
                </div>
              </div>
              
              <Button type="submit" disabled={isUploading}>
                {isUploading ? "Adding Banner..." : "Add Banner"}
                {!isUploading && <PlusCircle className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Current Banners</CardTitle>
                <CardDescription>A list of banners currently active on your site.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
                {banners.map(banner => (
                    <Card key={banner.id} className="overflow-hidden">
                        <Image src={banner.imageUrl} alt={banner.title} width={600} height={200} className="w-full object-cover" />
                        <div className="p-4 flex justify-between items-center">
                            <p className="font-medium">{banner.title}</p>
                            <Button variant="destructive" size="icon" onClick={() => deleteBanner(banner.id)}>
                                <Trash className="h-4 w-4" />
                                <span className="sr-only">Delete Banner</span>
                            </Button>
                        </div>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
