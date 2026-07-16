import { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Bot } from 'lucide-react';
import { MessageBubble } from '../components/MessageBubble';
import { TypingIndicator } from '../components/TypingIndicator';
import { useChatbot, Message } from '../lib/chatbot';

export default function ChatPage() {
  const { processQuery, isDataLoaded } = useChatbot();
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'bot',
      content: "Hello 👋 I'm your smart assistant. Type your employee number, month, and year to get your salary details.",
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  // Focus input on load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text || isThinking) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    // Process and respond with delay
    setTimeout(() => {
      const responseText = processQuery(text);
      const isFormattedText = responseText.includes('─────────────────────');
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: responseText,
        isFormattedText,
      };
      
      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
      
      // Re-focus input after bot replies
      setTimeout(() => inputRef.current?.focus(), 10);
    }, 1200 + Math.random() * 500); // 1.2 - 1.7s simulated delay
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background items-center font-sans">
      <div className="w-full h-full max-w-4xl flex flex-col bg-background sm:shadow-2xl sm:my-0 relative overflow-hidden">
        
        {/* Header */}
        <header className="flex-none h-16 sm:h-20 bg-white border-b border-gray-100 flex items-center px-4 sm:px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm text-white">
              <Bot size={22} />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 text-lg leading-tight">HR Assistant</h1>
              <p className="text-xs font-medium text-emerald-600 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Online
              </p>
            </div>
          </div>
        </header>

        {/* Scrollable Messages Area */}
        <main 
          ref={scrollAreaRef}
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 pb-32 scroll-smooth"
          data-testid="message-list"
        >
          {messages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              role={msg.role} 
              content={msg.content} 
              isFormattedText={msg.isFormattedText} 
            />
          ))}
          
          {isThinking && (
            <MessageBubble role="bot" content={<TypingIndicator />} />
          )}
        </main>

        {/* Sticky Input Bar */}
        <div className="absolute bottom-0 w-full p-4 sm:p-6 bg-gradient-to-t from-background via-background/95 to-transparent pt-12">
          <div className="relative max-w-3xl mx-auto flex items-center shadow-lg rounded-full bg-white border border-gray-100 p-1.5 group focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isThinking || !isDataLoaded}
              placeholder="Type your employee number, month and year..."
              className="flex-1 bg-transparent px-4 sm:px-6 py-3 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none disabled:opacity-50"
              data-testid="input-chat"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isThinking || !isDataLoaded}
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary transition-all active:scale-95"
              data-testid="button-send"
              aria-label="Send message"
            >
              <SendHorizontal size={20} className="ml-0.5" />
            </button>
          </div>
          
          <div className="text-center mt-3">
             <p className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
               Confidential HR Salary System
             </p>
          </div>
        </div>

      </div>
    </div>
  );
}
