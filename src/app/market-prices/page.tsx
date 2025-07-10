'use client';
import { Chat } from '@/components/Chat';
import { getMarketPriceAnalysis } from '@/ai/flows/market-price-analysis';
import { useLanguage } from '@/context/LanguageContext';

const translations = {
    en: {
        title: "Mandi Price Chatbot",
        description: "Ask about crop prices, for example: 'What is the price of tomato today?'",
        initialMessage: "Welcome to the Mandi Price Chatbot! How can I help you with market prices today?",
        placeholder: "Type your question in English...",
    },
    kn: {
        title: "ಮಂಡಿ ಬೆಲೆ ಚಾಟ್‌ಬಾಟ್",
        description: "ಬೆಳೆಗಳ ಬೆಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ, ಉದಾಹರಣೆಗೆ: 'ಇವತ್ತು ಟೊಮಾಟೋ ಬೆಲೆ ಎಷ್ಟು?'",
        initialMessage: "ಮಂಡಿ ಬೆಲೆ ಚಾಟ್‌ಬಾಟ್‌ಗೆ ಸುಸ್ವಾಗತ! ಇಂದು ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳೊಂದಿಗೆ ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
        placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    },
    hi: {
        title: "मंडी मूल्य चैटबॉट",
        description: "फसलों की कीमतों के बारे में पूछें, उदाहरण के लिए: 'आज टमाटर का दाम क्या है?'",
        initialMessage: "मंडी मूल्य चैटबॉट में आपका स्वागत है! मैं आज बाजार मूल्यों के साथ आपकी कैसे मदद कर सकता हूँ?",
        placeholder: "अपना प्रश्न हिंदी में टाइप करें...",
    },
};

export default function MarketPricesPage() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <Chat
            title={t.title}
            description={t.description}
            initialMessage={t.initialMessage}
            action={getMarketPriceAnalysis}
            responseKey="analysis"
            language={language}
            placeholder={t.placeholder}
        />
    );
}
