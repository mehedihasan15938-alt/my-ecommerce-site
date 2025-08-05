
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, ShoppingCart, Activity, Package, AlertCircle } from "lucide-react";
import { SalesChart } from "@/components/charts/sales-chart";
import { products, categories, brands } from "@/lib/mock-data";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const orders = [
    { id: 'ORD-001', customer: 'John Doe', date: '2024-07-28', total: 75.00, status: 'Delivered' },
    { id: 'ORD-002', customer: 'Jane Smith', date: '2024-07-27', total: 125.50, status: 'Shipped' },
    { id: 'ORD-003', customer: 'Bob Johnson', date: '2024-07-26', total: 42.00, status: 'Processing' },
    { id: 'ORD-004', customer: 'Alice Williams', date: '2024-07-25', total: 250.00, status: 'Delivered' },
    { id: 'ORD-005', customer: 'Charlie Brown', date: '2024-07-24', total: 15.75, status: 'Cancelled' },
];

const outOfStockProducts = products.filter(p => p.stock === 0).slice(0, 5);
const bestSellingProducts = [...products].sort((a,b) => (b.reviews.length * b.rating) - (a.reviews.length * a.rating)).slice(0,5);


export default function AdminDashboardPage() {
    return (
        <div className="flex flex-col gap-8 p-4 sm:p-6">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">৳45,231.89</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Sales</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+12,234</div>
                        <p className="text-xs text-muted-foreground">+19% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2350</div>
                        <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5,231</div>
                        <p className="text-xs text-muted-foreground">+12.5% from last month</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>Sales Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <SalesChart />
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Orders</CardTitle>
                        <CardDescription>You have 265 orders this month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.slice(0, 5).map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell>
                                            <div className="font-medium">{order.customer}</div>
                                            <div className="text-sm text-muted-foreground">{order.date}</div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge 
                                                variant={order.status === 'Delivered' ? 'default' : order.status === 'Cancelled' ? 'destructive' : 'secondary'}
                                                className={`${order.status === 'Delivered' && 'bg-green-500'}`}
                                            >
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">৳{order.total.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Best Selling Products</CardTitle>
                         <CardDescription>Top performing products in your store.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Table>
                           <TableBody>
                               {bestSellingProducts.map(product => (
                                   <TableRow key={product.id}>
                                       <TableCell>
                                           <Image src={product.images[0]} alt={product.name} width={40} height={40} className="rounded-md" />
                                       </TableCell>
                                       <TableCell>
                                           <Link href={`/products/${product.id}`} className="font-medium hover:underline">{product.name}</Link>
                                           <div className="text-sm text-muted-foreground">{product.category}</div>
                                       </TableCell>
                                       <TableCell className="text-right">৳{product.price.toFixed(2)}</TableCell>
                                   </TableRow>
                               ))}
                           </TableBody>
                       </Table>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><AlertCircle className="text-destructive"/> Low Stock / Out of Stock</CardTitle>
                         <CardDescription>Products that need restocking soon.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Table>
                           <TableBody>
                               {outOfStockProducts.map(product => (
                                   <TableRow key={product.id}>
                                        <TableCell>
                                           <Image src={product.images[0]} alt={product.name} width={40} height={40} className="rounded-md" />
                                       </TableCell>
                                       <TableCell>
                                           <Link href={`/products/${product.id}`} className="font-medium hover:underline">{product.name}</Link>
                                           <div className="text-sm text-muted-foreground">{product.category}</div>
                                       </TableCell>
                                       <TableCell className="text-right">
                                           <Badge variant="destructive">Out of Stock</Badge>
                                       </TableCell>
                                       <TableCell>
                                           <Button asChild variant="outline" size="sm"><Link href="/admin/products">Restock</Link></Button>
                                       </TableCell>
                                   </TableRow>
                               ))}
                           </TableBody>
                       </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
