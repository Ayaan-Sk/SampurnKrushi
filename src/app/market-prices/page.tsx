import { Chat } from '@/components/Chat';
import { getMarketPriceAnalysis } from '@/ai/flows/market-price-analysis';

export default function MarketPricesPage() {
    return (
        <Chat
            title="Mandi Price Chatbot"
            description="Ask about crop prices, for example: 'ಇವತ್ತು ಟೊಮಾಟೋ ಬೆಲೆ ಎಷ್ಟು?'"
            initialMessage="Welcome to the Mandi Price Chatbot! How can I help you with market prices today?"
            action={getMarketPriceAnalysis}
            responseKey="analysis"
        />
    );
}
