import { FeatureCard } from '@/components/FeatureCard';
import { Leaf, LineChart, FileText } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Sampoorna Krishi</h1>
        <p className="mt-2 text-lg md:text-xl text-muted-foreground">Your AI-powered farming companion.</p>
      </div>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <FeatureCard
          icon={<Leaf className="w-12 h-12 text-primary" />}
          title="AI Crop Doctor"
          description="Snap a photo of your plant to identify diseases and get treatment advice."
          href="/crop-doctor"
        />
        <FeatureCard
          icon={<LineChart className="w-12 h-12 text-primary" />}
          title="Mandi Price Chatbot"
          description="Get real-time market prices and trends for your crops."
          href="/market-prices"
        />
        <FeatureCard
          icon={<FileText className="w-12 h-12 text-primary" />}
          title="Govt. Scheme Info"
          description="Find and understand government schemes and subsidies available to you."
          href="/schemes"
        />
      </div>
    </div>
  );
}
