
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

const initialOrders = [
    { id: 'ORD-001', customer: 'John Doe', date: '2024-07-28', total: 75.00, status: 'Delivered' as OrderStatus, payment: 'Paid' },
    { id: 'ORD-002', customer: 'Jane Smith', date: '2024-07-27', total: 125.50, status: 'Shipped' as OrderStatus, payment: 'Paid' },
    { id: 'ORD-003', customer: 'Bob Johnson', date: '2024-07-26', total: 42.00, status: 'Processing' as OrderStatus, payment: 'Unpaid' },
    { id: 'ORD-004', customer: 'Alice Williams', date: '2024-07-25', total: 250.00, status: 'Delivered' as OrderStatus, payment: 'Paid' },
    { id: 'ORD-005', customer: 'Charlie Brown', date: '2024-07-24', total: 15.75, status: 'Cancelled' as OrderStatus, payment: 'Refunded' },
    { id: 'ORD-006', customer: 'Diana Prince', date: '2024-07-28', total: 99.99, status: 'Processing' as OrderStatus, payment: 'Paid' },
    { id: 'ORD-007', customer: 'Bruce Wayne', date: '2024-07-28', total: 500.00, status: 'Shipped' as OrderStatus, payment: 'Paid' },
];

const getStatusBadgeVariant = (status: OrderStatus) => {
    switch (status) {
        case 'Delivered': return 'default';
        case 'Shipped': return 'secondary';
        case 'Processing': return 'outline';
        case 'Cancelled': return 'destructive';
        default: return 'outline';
    }
};

const getStatusBadgeClass = (status: OrderStatus) => {
     switch (status) {
        case 'Delivered': return 'bg-green-500';
        case 'Shipped': return 'bg-blue-500 text-white';
        default: return '';
    }
}

export default function AdminOrdersPage() {

    const [orders, setOrders] = useState(initialOrders);

    const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    };


    return (
        <div className="flex flex-col gap-8 p-4 sm:p-6">
             <h1 className="text-3xl font-bold font-headline">Order Management</h1>
            <Card>
                <CardHeader>
                    <CardTitle>All Orders</CardTitle>
                    <CardDescription>View and manage all orders placed on your store.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.id}</TableCell>
                                    <TableCell>{order.customer}</TableCell>
                                    <TableCell>{order.date}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(order.status)} className={getStatusBadgeClass(order.status)}>
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                     <TableCell>
                                        <Badge variant={order.payment === 'Paid' ? 'default' : 'secondary'} className={order.payment === 'Paid' ? 'bg-green-500' : ''}>
                                            {order.payment}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">৳{order.total.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'Processing')}>Set as Processing</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'Shipped')}>Set as Shipped</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'Delivered')}>Set as Delivered</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'Cancelled')}>Set as Cancelled</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
