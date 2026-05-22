import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, User, Send, Sparkles, MessageSquare, AlertCircle, HelpCircle } from 'lucide-react';

interface AiAssistantProps {
  onSelectStoreById: (storeId: string) => void;
}

export default function AiAssistant({ onSelectStoreById }: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome, Guest, to ShopCity Neural Concierge. I am connected directly to our mall grid. Ask me about active product discounts, store locations, gourmet dining recommendations, or ask for a customized shopping trip itinerary!',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to newest messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToSend,
          history: messages.filter(m => m.id !== 'welcome')
        })
      });

      if (!response.ok) {
        throw new Error('AI Server is unresponsive.');
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.responseText || 'I could not synthesize a proper answer. Please ask again.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Check if response contains references to select specific stores in the UI automatically
      const textLower = textToSend.toLowerCase();
      if (textLower.includes('gucci')) onSelectStoreById('gucci');
      else if (textLower.includes('prada')) onSelectStoreById('prada');
      else if (textLower.includes('rolex')) onSelectStoreById('rolex');
      else if (textLower.includes('apple')) onSelectStoreById('apple');
      else if (textLower.includes('sony')) onSelectStoreById('sony');
      else if (textLower.includes('sushi')) onSelectStoreById('sushi_zen');
      else if (textLower.includes('burger')) onSelectStoreById('burger_lab');

    } catch (err: any) {
      console.error('Error communicating with AI endpoint:', err);
      // Fallback message
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: 'Apologies, valued Guest. My connection to the central brain seems interrupted. Check your server status and verify GEMINI_API_KEY environment config.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const PRESET_PROMPTS = [
    { text: 'Where can I find Prada and Gucci?', icon: '👜' },
    { text: 'Suggest top-rated dining spots with wait times.', icon: '🍱' },
    { text: 'How do I reach Apple Lab from Level 1?', icon: '📱' },
    { text: 'Are there charging stations on Parking levels?', icon: '⚡' }
  ];

  return (
    <div className="bg-[#080808] border border-white/10 rounded-2xl flex flex-col h-[520px] overflow-hidden relative shadow-2xl">
      {/* Decorative top strip */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#c5a059] to-[#ebd29b]" />

      {/* Concierge Title Header */}
      <div className="p-4 bg-[#050505] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#c5a059]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-serif uppercase tracking-wider">
              ShopCity Concierge Assistant
            </h3>
            <p className="text-[10px] text-zinc-400 font-mono tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-grow-cyan bg-green-500 animate-pulse" />
              CONNECTED • GEMINI COGNITION ENGINE
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono px-2 py-1 rounded bg-[#111111] border border-white/10 text-[#c5a059]">
          V1.4 HOLO
        </span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0a0a0a]/30 scrollbar-thin scrollbar-thumb-zinc-800">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            {/* Avatar block */}
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center border text-xs sm:flex shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-zinc-800 border-white/10 text-white'
                  : 'bg-[#c5a059]/10 border-[#c5a059]/30 text-[#c5a059]'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble contents */}
            <div className={`flex flex-col max-w-[80%] ${msg.sender === 'user' ? 'items-end' : ''}`}>
              <div
                className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#c5a059] text-black font-semibold rounded-tr-none shadow-md shadow-[#c5a059]/10'
                    : 'bg-[#111111] text-[#e0e0e0] border border-white/10 rounded-tl-none font-sans'
                }`}
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-[#e0e0e0]/40 font-mono mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {/* Loading Indicator inside bubbles */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] shrink-0">
              <Bot className="w-4 h-4 animate-pulse" />
            </div>
            <div className="p-3 bg-[#111111] border border-white/10 rounded-2xl rounded-tl-none flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#ebd29b] animate-bounce" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Prompts bar */}
      {messages.length === 1 && (
        <div className="px-4 py-2 border-t border-white/10 bg-[#050505]/40">
          <p className="text-[10px] font-mono text-zinc-500 mb-2 flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-[#c5a059]" /> QUICK QUERIES
          </p>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt.text)}
                className="p-2 text-left bg-[#111111] hover:bg-[#1a1a1a] border border-white/5 hover:border-[#c5a059]/35 rounded-xl text-[11px] text-[#e0e0e0]/75 hover:text-white transition-all duration-200 flex items-center gap-1.5 line-clamp-1 cursor-pointer"
              >
                <span>{prompt.icon}</span>
                <span className="truncate">{prompt.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Text Input area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="p-3 bg-[#050505] border-t border-white/10 flex gap-2 z-10"
      >
        <input
          type="text"
          id="input-ai-concierge"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask ShopCity Concierge..."
          disabled={isLoading}
          className="flex-1 bg-[#111111] border border-white/10 text-white rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#c5a059] disabled:opacity-50"
        />
        <button
          type="submit"
          id="btn-send-chat"
          disabled={!inputText.trim() || isLoading}
          className="px-4 py-2.5 bg-[#c5a059] hover:bg-[#ebd29b] disabled:bg-zinc-800 text-black disabled:text-zinc-650 rounded-xl flex items-center justify-center transition-all duration-200 border border-transparent font-bold cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
