import { Loader2 } from 'lucide-react';

export default function Spinner() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <Loader2 className="h-16 w-16 animate-spin text-accent" />
      <p className="mt-4 text-lg text-muted-foreground">Loading Secure Session...</p>
    </div>
  );
}
