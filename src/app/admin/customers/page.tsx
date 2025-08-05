
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const customers = [
    { id: 'CUST-001', name: 'John Doe', email: 'john.doe@example.com', joinDate: '2024-07-01', totalOrders: 5, status: 'Active' },
    { id: 'CUST-002', name: 'Jane Smith', email: 'jane.smith@example.com', joinDate: '2024-06-15', totalOrders: 2, status: 'Active' },
    { id: 'CUST-003', name: 'Bob Johnson', email: 'bob.j@example.com', joinDate: '2024-05-20', totalOrders: 10, status: 'Blocked' },
    { id: 'CUST-004', name: 'Alice Williams', email: 'alice.w@example.com', joinDate: '2024-07-10', totalOrders: 1, status: 'Active' },
    { id: 'CUST-005', name: 'Charlie Brown', email: 'charlie@example.com', joinDate: '2024-04-01', totalOrders: 8, status: 'Active' },
];

export default function AdminCustomersPage() {
    const [customerList, setCustomerList] = useState(customers);

    const toggleBlockStatus = (customerId: string) => {
        setCustomerList(customerList.map(c => 
            c.id === customerId 
                ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' } 
                : c
        ));
    };

    return (
        <div className="flex flex-col gap-8 p-4 sm:p-6">
            <h1 className="text-3xl font-bold font-headline">Customer Management</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Customer List</CardTitle>
                    <CardDescription>A list of all registered users on your platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Total Orders</TableHead>
                                <TableHead>Join Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customerList.map((customer) => (
                                <TableRow key={customer.id}>
                                    <TableCell>
                                        <div className="font-medium">{customer.name}</div>
                                        <div className="text-sm text-muted-foreground">{customer.email}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={customer.status === 'Active' ? 'default' : 'destructive'} className={`${customer.status === 'Active' && 'bg-green-500'}`}>
                                            {customer.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-center">{customer.totalOrders}</TableCell>
                                    <TableCell>{customer.joinDate}</TableCell>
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
                                                <DropdownMenuItem onClick={() => toggleBlockStatus(customer.id)}>
                                                    {customer.status === 'Active' ? 'Block User' : 'Unblock User'}
                                                </DropdownMenuItem>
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
    );
}
