'use client';
import { FeatureCard } from '@/components/FeatureCard';
import { Leaf, LineChart, FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const translations = {
  en: {
    title: 'Sampoorna Krishi',
    subtitle: 'Your AI-powered farming companion.',
    cropDoctorTitle: 'AI Crop Doctor',
    cropDoctorDescription: 'Snap a photo of your plant to identify diseases and get treatment advice.',
    mandiPriceTitle: 'Mandi Price Chatbot',
    mandiPriceDescription: 'Get real-time market prices and trends for your crops.',
    schemeInfoTitle: 'Govt. Scheme Info',
    schemeInfoDescription: 'Find and understand government schemes and subsidies available to you.',
  },
  kn: {
    title: 'ಸಂಪೂರ್ಣ ಕೃಷಿ',
    subtitle: 'ನಿಮ್ಮ AI-ಚಾಲಿತ ಕೃಷಿ ಒಡನಾಡಿ.',
    cropDoctorTitle: 'AI ಬೆಳೆ ವೈದ್ಯ',
    cropDoctorDescription: 'ರೋಗಗಳನ್ನು ಗುರುತಿಸಲು ಮತ್ತು ಚಿಕಿತ್ಸೆಯ ಸಲಹೆ ಪಡೆಯಲು ನಿಮ್ಮ ಸಸ್ಯದ ಫೋಟೋವನ್ನು ತೆಗೆಯಿರಿ.',
    mandiPriceTitle: 'ಮಂಡಿ ಬೆಲೆ ಚಾಟ್‌ಬಾಟ್',
    mandiPriceDescription: 'ನಿಮ್ಮ ಬೆಳೆಗಳಿಗೆ ನೈಜ-ಸಮಯದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಪ್ರವೃತ್ತಿಗಳನ್ನು ಪಡೆಯಿರಿ.',
    schemeInfoTitle: 'ಸರ್ಕಾರಿ ಯೋಜನೆ ಮಾಹಿತಿ',
    schemeInfoDescription: 'ನಿಮಗೆ ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸಬ್ಸಿಡಿಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
  },
  hi: {
    title: 'सम्पूर्ण कृषि',
    subtitle: 'आपका AI-संचालित खेती साथी।',
    cropDoctorTitle: 'एआई फसल डॉक्टर',
    cropDoctorDescription: 'बीमारियों की पहचान करने और उपचार की सलाह पाने के लिए अपने पौधे की तस्वीर लें।',
    mandiPriceTitle: 'मंडी मूल्य चैटबॉट',
    mandiPriceDescription: 'अपनी फसलों के लिए वास्तविक समय में बाजार मूल्य और रुझान प्राप्त करें।',
    schemeInfoTitle: 'सरकारी योजना जानकारी',
    schemeInfoDescription: 'आपके लिए उपलब्ध सरकारी योजनाओं और सब्सिडी को खोजें और समझें।',
  },
};


export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">{t.title}</h1>
        <p className="mt-2 text-lg md:text-xl text-muted-foreground">{t.subtitle}</p>
      </div>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <FeatureCard
          icon={<Leaf className="w-12 h-12 text-primary" />}
          title={t.cropDoctorTitle}
          description={t.cropDoctorDescription}
          href="/crop-doctor"
        />
        <FeatureCard
          icon={<LineChart className="w-12 h-12 text-primary" />}
          title={t.mandiPriceTitle}
          description={t.mandiPriceDescription}
          href="/market-prices"
        />
        <FeatureCard
          icon={<FileText className="w-12 h-12 text-primary" />}
          title={t.schemeInfoTitle}
          description={t.schemeInfoDescription}
          href="/schemes"
        />
      </div>
    </div>
  );
}
