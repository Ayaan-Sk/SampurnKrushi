'use client';

import { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage, type Language } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
];

export function LanguageSelector() {
  const { language, setLanguage, isLanguageSelected, setIsLanguageSelected } = useLanguage();

  useEffect(() => {
    const storedLang = localStorage.getItem('app-language');
    if (storedLang) {
      setLanguage(storedLang as Language);
      setIsLanguageSelected(true);
    }
  }, [setLanguage, setIsLanguageSelected]);

  const handleLanguageSelect = (langCode: Language) => {
    setLanguage(langCode);
    setIsLanguageSelected(true);
    localStorage.setItem('app-language', langCode);
  };

  return (
    <Dialog open={!isLanguageSelected}>
      <DialogContent className="sm:max-w-md" hideCloseButton>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Globe className="h-6 w-6" /> Welcome! / ಸ್ವಾಗತ! / स्वागत!
          </DialogTitle>
          <DialogDescription>
            Please select your preferred language.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col space-y-2 pt-4">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              variant="outline"
              size="lg"
              className="justify-start text-base"
            >
              <span className="font-semibold w-24">{lang.name}</span>
              <span>{lang.nativeName}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
