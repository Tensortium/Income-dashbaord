'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Spinner from '@/components/Spinner';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
} from '@/components/ui/sidebar';
import ChatbotPopover from '@/components/ChatbotPopover';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Home, Shield, BarChart2 } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const chartData = [
  { date: '2024-07-15', bugs: 2, features: 1, other: 0 },
  { date: '2024-07-16', bugs: 1, features: 3, other: 1 },
  { date: '2024-07-17', bugs: 0, features: 2, other: 2 },
  { date: '2024-07-18', bugs: 3, features: 1, other: 0 },
  { date: '2024-07-19', bugs: 1, features: 0, other: 1 },
  { date: '2024-07-20', bugs: 2, features: 2, other: 0 },
  { date: '2024-07-21', bugs: 1, features: 1, other: 1 },
];

const chartConfig = {
  bugs: {
    label: 'Bugs',
    color: 'hsl(var(--destructive))',
  },
  features: {
    label: 'Features',
    color: 'hsl(var(--primary))',
  },
  other: {
    label: 'Other',
    color: 'hsl(var(--muted-foreground))',
  },
} satisfies ChartConfig;


const mockFeedback = [
    { id: 1, subject: 'Report Visualization Error', type: 'Bug', date: '2024-07-21', status: 'Open' },
    { id: 2, subject: 'Add Dark Mode', type: 'Feature Request', date: '2024-07-20', status: 'Completed' },
    { id: 3, subject: 'Slow loading times on dashboard', type: 'Bug', date: '2024-07-19', status: 'In Progress' },
    { id: 4, subject: 'Export to PDF functionality', type: 'Feature Request', date: '2024-07-18', status: 'Open' },
    { id: 5, subject: 'Typo in the main title', type: 'Other', date: '2024-07-17', status: 'Completed' },
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;
    try {
      const userString = localStorage.getItem('user');
      if (userString) {
        const user = JSON.parse(userString);
        if (user.isAdmin) {
          if (isMounted) {
            setIsAuthenticated(true);
          }
        } else {
          router.replace('/');
        }
      } else {
        router.replace('/login');
      }
    } catch (e) {
      console.error('Could not access localStorage or parse user data. Redirecting to login.');
      router.replace('/login');
    } finally {
      if (isMounted) {
        setIsLoading(false);
      }
    }
    return () => {
      isMounted = false;
    };
  }, [router]);

  if (isLoading) {
    return <Spinner />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => router.push('/')} tooltip="Dashboard">
                        <Home className="text-orange-400" />
                        <span>Dashboard</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => router.push('/admin')} isActive tooltip="Admin Panel">
                        <Shield />
                        <span>Admin Panel</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarContent>
        <ChatbotPopover />
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen flex-col bg-secondary/50">
          <Header />
          <main className="flex-1 p-4 sm:p-6 md:p-8">
            <div className="mx-auto w-full max-w-7xl space-y-6">
                <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart2 className="h-6 w-6" />
                            Feedback Submissions
                        </CardTitle>
                        <CardDescription>
                            A summary of user feedback submitted over the last 7 days.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="h-64 w-full">
                            <BarChart data={chartData} accessibilityLayer>
                                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <ChartLegend content={<ChartLegendContent />} />
                                <Bar dataKey="bugs" stackId="a" fill="var(--color-bugs)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="features" stackId="a" fill="var(--color-features)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="other" stackId="a" fill="var(--color-other)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Feedback</CardTitle>
                        <CardDescription>
                            Here is the latest feedback submitted by users.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead>Subject</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockFeedback.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.subject}</TableCell>
                                        <TableCell>
                                             <Badge variant={
                                                item.type === 'Bug' ? 'destructive' : 
                                                item.type === 'Feature Request' ? 'default' : 
                                                'secondary'
                                            }
                                            className="capitalize"
                                            >
                                                {item.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{item.date}</TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                item.status === 'Open' ? 'outline' : 
                                                item.status === 'In Progress' ? 'secondary' : 
                                                'default'
                                            }
                                            className="border-primary/50"
                                            >
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
