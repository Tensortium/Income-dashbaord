'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Spinner from '@/components/Spinner';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar';
import ChatbotPopover from '@/components/ChatbotPopover';
import { Home, Shield } from 'lucide-react';

type User = {
  name: string;
  email: string;
  isAdmin: boolean;
};

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const userString = localStorage.getItem('user');
      if (userString) {
        setUser(JSON.parse(userString));
      } else {
        router.replace('/login');
      }
    } catch (e) {
      console.error('Could not access localStorage. Redirecting to login.');
      router.replace('/login');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading || !user) {
    return <Spinner />;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => router.push('/')} isActive tooltip="Dashboard">
                        <Home className="text-orange-400" />
                        <span>Dashboard</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                {user.isAdmin && (
                  <SidebarMenuItem>
                      <SidebarMenuButton onClick={() => router.push('/admin')} tooltip="Admin Panel">
                          <Shield />
                          <span>Admin Panel</span>
                      </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
            </SidebarMenu>
        </SidebarContent>
        <ChatbotPopover />
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen flex-col bg-secondary/50">
          <Header />
          <main className="flex-1 p-4 sm:p-6 md:p-8">
            <div className="mx-auto w-full max-w-7xl rounded-xl border bg-card p-2 shadow-lg md:p-4">
              <iframe
                title="REPORT FINAL"
                width="100%"
                className="aspect-video min-h-[400px] rounded-lg md:min-h-[600px]"
                src="https://app.powerbi.com/reportEmbed?reportId=67f6a486-5f0b-4d6d-86c5-74e78db4d473&autoAuth=true&ctid=7f19d7ea-84b0-499d-8276-fd6e5f760a31&actionBarEnabled=true"
                frameBorder="0"
                allowFullScreen={true}
              ></iframe>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
