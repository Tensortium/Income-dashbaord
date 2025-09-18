'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Globe, LogIn, AlertCircle, Shield } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 600));

    try {
        if (email === 'admin@example.com' && password === 'adminpassword') {
            localStorage.setItem('user', JSON.stringify({ email: 'admin@example.com', name: 'Admin User', isAdmin: true }));
            router.push('/admin');
        } else if (email === 'user@example.com' && password === 'password') {
            localStorage.setItem('user', JSON.stringify({ email: 'user@example.com', name: 'Authorized User', isAdmin: false }));
            router.push('/');
        } else {
            setError('Invalid email or password. Please try again.');
        }
    } catch (e) {
        setError('Failed to access local storage. Please enable it in your browser.');
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleAdminLoginClick = () => {
    setEmail('admin@example.com');
    setPassword('adminpassword');
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4 bg-gradient-to-br from-background to-secondary">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-accent/10 text-accent p-3 rounded-full">
            <Globe className="h-10 w-10 text-orange-400" />
          </div>
        </div>
        <Card className="w-full shadow-2xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold tracking-tight">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access the dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="h-12 text-base"
                />
              </div>
              {error && (
                <Alert variant="destructive" className="mt-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Login Failed</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="flex flex-col sm:flex-row gap-2">
                 <Button type="submit" className="w-full h-12 text-base font-semibold" disabled={isLoading}>
                    {isLoading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground"></div>
                    ) : (
                      <>
                        <LogIn className="mr-2 h-5 w-5" />
                        Sign In
                      </>
                    )}
                  </Button>
                  <Button type="button" variant="outline" className="w-full h-12 text-base font-semibold" onClick={handleAdminLoginClick} disabled={isLoading}>
                    <Shield className="mr-2 h-5 w-5" />
                    Login as Admin
                  </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground text-center w-full">
              This system is for authorized users only. All activities are monitored.
            </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
