
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { products as initialProducts } from '@/lib/mock-data';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { getProductRecommendations } from '@/ai/flows/product-recommendations';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from '@/components/ui/skeleton';

type Review = { id: number; author: string; rating: number; comment: string };
type Product = typeof initialProducts[0];

const PRODUCTS_STORAGE_KEY = 'barakha-shop-products';

const ProductCard = ({ product }: { product: Product }) => (
    <Card className="w-full max-w-sm overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover"
            data-ai-hint="product image"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        {product.category && <Badge variant="secondary" className="mb-2">{product.category}</Badge>}
        <CardTitle className="text-base font-headline leading-tight">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <div>
          {product.discountedPrice ? (
            <>
              <p className="text-lg font-bold text-primary">৳{product.discountedPrice.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground line-through">৳{product.price.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-lg font-bold text-primary">৳{product.price.toFixed(2)}</p>
          )}
        </div>
        <Button asChild size="sm">
          <Link href={`/products/${product.id}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );

export default function ProductDetailPage() {
  const params = useParams();
  const productId = typeof params.id === 'string' ? params.id : '';
  
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const product = allProducts.find(p => p.id === productId);

  const { toast } = useToast();
  
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ author: '', rating: 0, comment: '' });
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(true);
  const [loadingProduct, setLoadingProduct] = useState(true);

  useEffect(() => {
    let products: Product[] = initialProducts;
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if(storedProducts) {
        products = JSON.parse(storedProducts);
      }
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      products = initialProducts;
    }
    setAllProducts(products);
    setLoadingProduct(false);
  }, []);

  useEffect(() => {
    if (loadingProduct) return;

    if (!product) {
      if(allProducts.length > 0) notFound();
      return;
    }
    
    setMainImage(product.images[0]);
    setReviews(product.reviews);

    const fetchRecommendations = async () => {
      setLoadingRecs(true);
      try {
          // Mock browsing history for demonstration
          const browsingHistory = "Classic Cotton T-Shirt, Smart Fitness Tracker";
          const recommendations = await getProductRecommendations({
            browsingHistory,
            currentProductId: product.id,
          });
          
          const recProducts = allProducts.filter(p => recommendations.recommendedProductIds.includes(p.id) && p.id !== product.id);
          setRecommendedProducts(recProducts);
      } catch (error) {
          console.error("Failed to get product recommendations:", error);
          // Fallback to a few random items from the same category if AI fails
          const fallbackRecs = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 5);
          setRecommendedProducts(fallbackRecs);
      } finally {
          setLoadingRecs(false);
      }
    };

    if (allProducts.length > 0) {
        fetchRecommendations();
    }

  }, [productId, allProducts, product, loadingProduct]);

  if (loadingProduct || !product) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="container mx-auto px-4 my-8 flex-grow">
                 <Card>
                    <div className="grid md:grid-cols-2 gap-8 p-8">
                        <div>
                            <Skeleton className="w-full h-[600px] rounded-lg" />
                            <div className="flex gap-2 mt-4">
                                <Skeleton className="w-20 h-20 rounded-lg" />
                                <Skeleton className="w-20 h-20 rounded-lg" />
                                <Skeleton className="w-20 h-20 rounded-lg" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-1/4" />
                            <Skeleton className="h-10 w-3/4" />
                            <Skeleton className="h-6 w-1/2" />
                            <Skeleton className="h-12 w-1/3" />
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-6 w-1/4" />
                             <div className="flex gap-4">
                                <Skeleton className="h-12 w-40" />
                                <Skeleton className="h-12 w-40" />
                            </div>
                        </div>
                    </div>
                </Card>
            </main>
            <Footer />
        </div>
    )
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.author && newReview.comment && newReview.rating > 0) {
      setReviews(prev => [...prev, { ...newReview, id: Date.now() }]);
      setNewReview({ author: '', rating: 0, comment: '' });
      toast({
          title: "Review Submitted",
          description: "Thank you for your feedback!",
      });
    } else {
        toast({
            title: "Incomplete Review",
            description: "Please fill all fields and provide a rating.",
            variant: "destructive"
        })
    }
  };


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="container mx-auto px-4 my-8 flex-grow">
        <Card>
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div>
              {mainImage ? (
                <>
                <div className="relative overflow-hidden rounded-lg group border">
                    <Image 
                        src={mainImage} 
                        alt={product.name} 
                        width={600} 
                        height={600} 
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-125"
                        data-ai-hint="product image"
                    />
                </div>
                <div className="flex gap-2 mt-4">
                    {product.images.map((img, idx) => (
                    <button key={idx} onClick={() => setMainImage(img)} className={`border-2 rounded-lg overflow-hidden ${mainImage === img ? 'border-primary' : 'border-transparent'}`}>
                        <Image src={img} alt={`${product.name} thumbnail ${idx + 1}`} width={80} height={80} className="object-cover" />
                    </button>
                    ))}
                </div>
                </>
              ) : (
                <Skeleton className="w-full h-[600px]" />
              )}
            </div>

            {/* Product Details */}
            <div>
              <Badge variant="secondary">{product.category}</Badge>
              <h1 className="text-4xl font-bold my-2 font-headline">{product.name}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                  ))}
                  <span className="ml-1">({reviews.length} reviews)</span>
                </div>
                <span>•</span>
                <span>Brand: {product.brand}</span>
              </div>
              <div className="my-4">
                {product.discountedPrice ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-primary">৳{product.discountedPrice.toFixed(2)}</span>
                    <span className="text-xl text-muted-foreground line-through">৳{product.price.toFixed(2)}</span>
                  </div>
                ) : (
                  <span className="text-4xl font-bold text-primary">৳{product.price.toFixed(2)}</span>
                )}
              </div>
              <p className="text-muted-foreground mb-4">{product.description}</p>
              <p className={`font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
              </p>
              <Separator className="my-6" />
              <div className="flex gap-4">
                <Button size="lg" disabled={product.stock === 0}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline">
                  <Heart className="mr-2 h-5 w-5" />
                  Add to Wishlist
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Reviews Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline">Ratings & Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-lg font-semibold mb-4">Customer Reviews</h3>
                <div className="space-y-6">
                  {reviews.length > 0 ? reviews.map(review => (
                    <div key={review.id}>
                      <div className="flex items-center mb-1">
                        <p className="font-semibold">{review.author}</p>
                        <div className="flex ml-4">
                          {Array(5).fill(0).map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  )) : (
                    <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="author">Your Name</Label>
                    <Input id="author" value={newReview.author} onChange={e => setNewReview({ ...newReview, author: e.target.value })} />
                  </div>
                  <div>
                    <Label>Your Rating</Label>
                     <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button type="button" key={star} onClick={() => setNewReview({ ...newReview, rating: star })}>
                                <Star className={`w-6 h-6 transition-colors ${newReview.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground hover:text-yellow-300'}`} />
                            </button>
                        ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="comment">Your Review</Label>
                    <Textarea id="comment" value={newReview.comment} onChange={e => setNewReview({ ...newReview, comment: e.target.value })} />
                  </div>
                  <Button type="submit">Submit Review</Button>
                </form>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Product Recommendations */}
        <section className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">You Might Also Like</h2>
            {loadingRecs ? (
                 <p className="text-center text-muted-foreground">Loading recommendations...</p>
            ) : recommendedProducts.length > 0 ? (
                <Carousel
                    opts={{
                    align: "start",
                    loop: false,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {recommendedProducts.map((rec) => (
                            <CarouselItem key={rec.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                                <div className="p-1 h-full">
                                    <ProductCard product={rec} />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-[-1rem]" />
                    <CarouselNext className="right-[-1rem]" />
                </Carousel>
            ) : (
                <p className="text-center text-muted-foreground">No recommendations available.</p>
            )}
        </section>

      </main>
      <Footer />
    </div>
  );
}
