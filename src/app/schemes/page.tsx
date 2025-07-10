'use client';
import { Chat } from '@/components/Chat';
import { getSchemeInfo } from '@/ai/flows/government-scheme-assistance';
import { useLanguage } from '@/context/LanguageContext';

const translations = {
    en: {
        title: "Government Scheme Info",
        description: "Ask about government schemes and subsidies, for example: 'Drip irrigation support'",
        initialMessage: "Hello! I can help you with information on government schemes for farmers. What would you like to know?",
        placeholder: "Type your question in English...",
    },
    kn: {
        title: "ಸರ್ಕಾರಿ ಯೋಜನೆ ಮಾಹಿತಿ",
        description: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸಬ್ಸಿಡಿಗಳ ಬಗ್ಗೆ ಕೇಳಿ, ಉದಾಹರಣೆಗೆ: 'ಹನಿ ನೀರಾವರಿ ಬೆಂಬಲ'",
        initialMessage: "ನಮಸ್ಕಾರ! ರೈತರಿಗಾಗಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿಯೊಂದಿಗೆ ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ನೀವು ಏನನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?",
        placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    },
    hi: {
        title: "सरकारी योजना जानकारी",
        description: "सरकारी योजनाओं और सब्सिडी के बारे में पूछें, उदाहरण के लिए: 'ड्रिप सिंचाई सहायता'",
        initialMessage: "नमस्ते! मैं किसानों के लिए सरकारी योजनाओं की जानकारी में आपकी मदद कर सकता हूँ। आप क्या जानना चाहेंगे?",
        placeholder: "अपना प्रश्न हिंदी में टाइप करें...",
    },
};

export default function GovernmentSchemesPage() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <Chat
            title={t.title}
            description={t.description}
            initialMessage={t.initialMessage}
            action={getSchemeInfo}
            responseKey="schemeInfo"
            language={language}
            placeholder={t.placeholder}
        />
    );
}
