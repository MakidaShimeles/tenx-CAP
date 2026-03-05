import { useState } from 'react';
import { nanaAPI } from '../api';
import './NanaChat.css';

export default function NanaChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
        { role: 'assistant', content: "👋 Hi! I'm **Nana**, your AI tutor. How can I help you today?" },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMsg = input.trim();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
        setLoading(true);

        try {
            const response = await nanaAPI.chat({ message: userMsg });
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: response.data.reply },
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: "I'm having trouble connecting. Please try again." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                className={`nana-fab ${isOpen ? 'nana-fab-open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                title="Chat with Nana AI"
            >
                {isOpen ? '✕' : '🤖'}
            </button>

            {isOpen && (
                <div className="nana-panel card-glass animate-fade-in">
                    <div className="nana-header">
                        <div className="nana-header-info">
                            <span className="nana-avatar">🤖</span>
                            <div>
                                <div className="nana-name">Nana AI</div>
                                <div className="nana-status">● Online — Technical Tutor</div>
                            </div>
                        </div>
                    </div>

                    <div className="nana-messages">
                        {messages.map((msg, i) => (
                            <div key={i} className={`nana-msg nana-msg-${msg.role}`}>
                                <div className="nana-msg-bubble">{msg.content}</div>
                            </div>
                        ))}
                        {loading && (
                            <div className="nana-msg nana-msg-assistant">
                                <div className="nana-msg-bubble nana-typing">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="nana-input-area">
                        <input
                            type="text"
                            className="input nana-input"
                            placeholder="Ask Nana anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                        />
                        <button className="btn btn-primary nana-send" onClick={sendMessage}>
                            →
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
