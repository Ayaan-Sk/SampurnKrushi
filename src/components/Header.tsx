import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';
import { SampoornaKrishiLogo } from '@/components/icons/SampoornaKrishiLogo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <SampoornaKrishiLogo className="h-6 w-6" />
            <span className="font-bold font-headline">Sampoorna Krishi</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
            <span className="sr-only">User Profile</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
