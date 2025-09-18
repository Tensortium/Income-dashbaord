'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Globe, LogOut, Shield } from 'lucide-react';
import FeedbackDialog from './FeedbackDialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SidebarTrigger } from './ui/sidebar';
import { useEffect, useState } from 'react';

type User = {
  name: string;
  email: string;
  isAdmin: boolean;
};

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userString = localStorage.getItem('user');
    if (userString) {
      setUser(JSON.parse(userString));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <Globe className="h-7 w-7 text-orange-400" />
          <h1 className="text-xl font-semibold text-foreground hidden sm:inline">
            Global Income Analysis
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
             <Tooltip>
              <TooltipTrigger asChild>
                 <FeedbackDialog />
              </TooltipTrigger>
              <TooltipContent>
                <p>Submit Feedback</p>
              </TooltipContent>
            </Tooltip>
            {user?.isAdmin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => router.push('/admin')}>
                    <Shield className="h-5 w-5" />
                     <span className="sr-only">Admin Controls</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Admin Panel</p>
                </TooltipContent>
              </Tooltip>
            )}
          </TooltipProvider>

          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
