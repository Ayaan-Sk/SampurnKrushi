import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, href, className }: FeatureCardProps) {
  return (
    <Link href={href} className={cn('block group', className)}>
      <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 group-hover:border-primary">
        <CardHeader className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-primary/10 rounded-full">{icon}</div>
          <CardTitle className="font-headline">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
