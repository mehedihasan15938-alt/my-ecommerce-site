
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { products as initialProducts } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const checkoutSchema = z.object({
  billingAddress: z.object({
    name: z.string().min(2, "Name is required."),
    address: z.string().min(5, "Address is required."),
    city: z.string().min(2, "City is required."),
    zip: z.string().min(4, "ZIP code is required."),
  }),
  shippingAddress: z.object({
    name: z.string().min(2, "Name is required."),
    address: z.string().min(5, "Address is required."),
    city: z.string().min(2, "City is required."),
    zip: z.string().min(4, "ZIP code is required."),
  }),
  deliveryMethod: z.string(),
  paymentMethod: z.string(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;
const PRODUCTS_STORAGE_KEY = 'barakha-shop-products';

export default function CheckoutPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState(initialProducts);
  const [isBkashModalOpen, setBkashModalOpen] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(initialProducts);
      }
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      setProducts(initialProducts);
    }
  }, []);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryMethod: "standard",
      paymentMethod: "cod",
    },
  });
  
  const cartItems = products.slice(0, 2);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.discountedPrice || item.price), 0);
  const shippingCost = 50.00;
  const total = subtotal + shippingCost;


  function onSubmit(data: CheckoutFormValues) {
    console.log(data);
    setOrderTotal(total);

    if (data.paymentMethod === 'bkash') {
        setBkashModalOpen(true);
    } else {
        toast({
            title: "Order Placed!",
            description: "Thank you for your purchase. We'll process your order shortly.",
        });
        form.reset();
    }
  }

  const handleBkashPaymentSuccess = () => {
    setBkashModalOpen(false);
    toast({
        title: "Order Placed Successfully!",
        description: "Your bKash payment has been confirmed. We'll process your order shortly.",
    });
    form.reset();
  }


  return (
    <>
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="container mx-auto px-4 my-8 flex-grow">
        <h1 className="text-4xl font-bold text-center mb-8 font-headline">Checkout</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
            {/* Left side: Forms */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Billing Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField control={form.control} name="billingAddress.name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="billingAddress.address" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid md:grid-cols-2 gap-4">
                     <FormField control={form.control} name="billingAddress.city" render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="billingAddress.zip" render={({ field }) => (
                      <FormItem>
                        <FormLabel>ZIP Code</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </CardContent>
              </Card>

              {/* In a real app, you would have a checkbox to use billing address for shipping */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Shipping Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <FormField control={form.control} name="shippingAddress.name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="shippingAddress.address" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid md:grid-cols-2 gap-4">
                     <FormField control={form.control} name="shippingAddress.city" render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="shippingAddress.zip" render={({ field }) => (
                      <FormItem>
                        <FormLabel>ZIP Code</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Delivery Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <FormField control={form.control} name="deliveryMethod" render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="standard" /></FormControl>
                                <FormLabel className="font-normal">Standard Delivery (৳50)</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="express" /></FormControl>
                                <FormLabel className="font-normal">Express Delivery (৳150)</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                        </FormItem>
                     )} />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="cod" /></FormControl>
                                <FormLabel className="font-normal">Cash on Delivery</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="bkash" /></FormControl>
                                <FormLabel className="font-normal">bKash</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="nagad" /></FormControl>
                                <FormLabel className="font-normal">Nagad</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value="ssl" /></FormControl>
                                <FormLabel className="font-normal">Card via SSLCommerz</FormLabel>
                              </FormItem>
                            </RadioGroup>
                           </FormControl>
                        </FormItem>
                     )} />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right side: Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="font-headline">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Image src={item.images[0]} alt={item.name} width={64} height={64} className="rounded-md" />
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">৳ {item.discountedPrice || item.price}</p>
                          </div>
                        </div>
                        <p className="font-medium">৳ {(item.discountedPrice || item.price).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>৳{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>৳{shippingCost.toFixed(2)}</span>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>৳{total.toFixed(2)}</span>
                  </div>
                  <Button type="submit" size="lg" className="w-full mt-6">Place Order</Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </Form>
      </main>
      <Footer />
    </div>

    <AlertDialog open={isBkashModalOpen} onOpenChange={setBkashModalOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle className="font-headline">bKash Payment</AlertDialogTitle>
            <AlertDialogDescription>
                Please complete your payment to finalize the order.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="text-center my-4">
                <p>Total Amount: <span className="font-bold text-lg">৳{orderTotal.toFixed(2)}</span></p>
                <p className="mt-2">Send money to our bKash merchant number:</p>
                <p className="font-bold text-xl my-2 text-primary">01XXXXXXXXX</p>
                <p className="text-sm text-muted-foreground">(This is a simulated payment process)</p>
            </div>
            <AlertDialogFooter>
                <Button variant="outline" onClick={() => setBkashModalOpen(false)}>Cancel</Button>
                <AlertDialogAction onClick={handleBkashPaymentSuccess}>Payment Completed</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  </>
  );
}
