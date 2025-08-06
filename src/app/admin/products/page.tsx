
"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { products as initialProducts, categories, brands } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Upload, PlusCircle, Edit, Trash } from "lucide-react";

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(0, "Price must be positive"),
  stock: z.coerce.number().min(0, "Stock must be positive"),
  category: z.string().min(1, "Category is required"),
  brand: z.string().min(1, "Brand is required"),
  image: z.string().url("Image URL is required").optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;
type Product = typeof initialProducts[0];

const PRODUCTS_STORAGE_KEY = 'barakha-shop-products';

export default function AdminProductsPage() {
  const { toast } = useToast();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [currentProducts, setCurrentProducts] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setCurrentProducts(JSON.parse(storedProducts));
      } else {
        setCurrentProducts(initialProducts);
      }
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      setCurrentProducts(initialProducts);
    }
  }, []);
  
  const updateProducts = (newProducts: Product[]) => {
      setCurrentProducts(newProducts);
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(newProducts));
       window.dispatchEvent(new Event('storage'));
  }

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", description: "", price: 0, stock: 0, category: "", brand: "" }
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setImageFile(event.target.files[0]);
    }
  };

  const onSubmit = async (data: ProductFormValues) => {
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
      const filePath = `products/${Date.now()}_${imageFile.name}`;
      const { data: uploadData, error } = await supabase.storage
        .from('products')
        .upload(filePath, imageFile);

      if (error) {
        throw error;
      }
      
      const { data: urlData } = supabase.storage
        .from('products')
        .getPublicUrl(filePath);

      imageUrl = urlData.publicUrl;

    } catch (error: any) {
      console.error("Image upload failed:", error);
      let description = "An unexpected error occurred. Please try again.";
       if (error.message && (error.message.includes('security policy') || error.message.includes('new row violates'))) {
          description = "You do not have permission to upload. Please check your Supabase Storage security policies for the 'products' bucket to ensure authenticated users can insert objects."
      }
      toast({
        title: "Image Upload Failed",
        description: description,
        variant: "destructive",
      });
      setIsUploading(false);
      return;
    }
    
    const newProduct: Product = {
        ...data,
        id: `prod_${Date.now()}`,
        images: [imageUrl],
        rating: 0,
        reviews: [],
        discountedPrice: null,
    };

    updateProducts([newProduct, ...currentProducts]);

    setIsUploading(false);
    toast({
      title: "Product Added",
      description: `${data.name} has been successfully added.`,
    });
    form.reset({ name: "", description: "", price: 0, stock: 0, category: "", brand: "" });
    setImageFile(null);
  };

  const deleteProduct = (productId: string) => {
    const updatedProducts = currentProducts.filter(p => p.id !== productId);
    updateProducts(updatedProducts);
    toast({
      title: "Product Deleted",
      description: "The product has been removed.",
    });
  };

  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Add New Product</CardTitle>
            <CardDescription>Fill in the details below to add a new product to your store.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" type="text" {...form.register("name")} />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...form.register("description")} />
                 {form.formState.errors.description && <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-3">
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" type="number" {...form.register("price")} />
                    {form.formState.errors.price && <p className="text-sm text-destructive">{form.formState.errors.price.message}</p>}
                 </div>
                 <div className="grid gap-3">
                    <Label htmlFor="stock">Stock</Label>
                    <Input id="stock" type="number" {...form.register("stock")} />
                    {form.formState.errors.stock && <p className="text-sm text-destructive">{form.formState.errors.stock.message}</p>}
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-3">
                    <Label htmlFor="category">Category</Label>
                    <Controller
                      name="category"
                      control={form.control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value || ''}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      )}
                    />
                     {form.formState.errors.category && <p className="text-sm text-destructive">{form.formState.errors.category.message}</p>}
                 </div>
                 <div className="grid gap-3">
                    <Label htmlFor="brand">Brand</Label>
                     <Controller
                      name="brand"
                      control={form.control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value || ''}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a brand" />
                          </SelectTrigger>
                          <SelectContent>
                            {brands.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {form.formState.errors.brand && <p className="text-sm text-destructive">{form.formState.errors.brand.message}</p>}
                 </div>
              </div>

              <div className="grid gap-3">
                <Label>Product Image</Label>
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
                {isUploading ? "Adding Product..." : "Add Product"}
                {!isUploading && <PlusCircle className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Product List</CardTitle>
                <CardDescription>A list of products in your store.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Image</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentProducts.slice(0, 10).map(product => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    <Image src={product.images[0]} alt={product.name} width={48} height={48} className="rounded-md object-cover" />
                                </TableCell>
                                <TableCell className="font-medium">{product.name}</TableCell>
                                <TableCell>
                                    <Badge variant={product.stock > 0 ? "default" : "destructive"} className={product.stock > 0 ? "bg-green-500" : ""}>
                                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                                    </Badge>
                                </TableCell>
                                <TableCell>৳{product.price.toFixed(2)}</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="icon" onClick={() => alert('Edit functionality coming soon!')}>
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                         <Button variant="destructive" size="icon" onClick={() => deleteProduct(product.id)}>
                                            <Trash className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
