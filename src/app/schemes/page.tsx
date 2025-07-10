import { Chat } from '@/components/Chat';
import { getSchemeInfo } from '@/ai/flows/government-scheme-assistance';

export default function GovernmentSchemesPage() {
    return (
        <Chat
            title="Government Scheme Info"
            description="Ask about government schemes and subsidies, for example: 'Drip irrigation support'"
            initialMessage="Hello! I can help you with information on government schemes for farmers. What would you like to know?"
            action={getSchemeInfo}
            responseKey="schemeInfo"
        />
    );
}
