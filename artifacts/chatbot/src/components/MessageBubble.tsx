import React from 'react';
import { Bot, User } from 'lucide-react';

interface MessageBubbleProps {
  role: 'bot' | 'user';
  content: React.ReactNode;
  isFormattedText?: boolean;
}

export function MessageBubble({ role, content, isFormattedText }: MessageBubbleProps) {
  const isBot = role === 'bot';

  return (
    <div 
      className={`animate-message flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-6 group`}
    >
      <div className={`flex max-w-[85%] sm:max-w-[75%] ${isBot ? 'flex-row' : 'flex-row-reverse'} items-end gap-3`}>
        {/* Avatar */}
        <div 
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm
            ${isBot 
              ? 'bg-white border border-gray-100 text-primary' 
              : 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white'
            }`}
        >
          {isBot ? <Bot size={18} /> : <User size={18} />}
        </div>

        {/* Bubble */}
        <div
          className={`relative px-5 py-3.5 shadow-sm text-[15px] leading-relaxed
            ${isBot 
              ? 'bg-white text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100/50' 
              : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl rounded-br-sm'
            }`}
        >
          {isFormattedText && typeof content === 'string' ? (
            <div className="whitespace-pre-wrap font-mono text-sm leading-6 tracking-tight">
              {formatRichText(content)}
            </div>
          ) : typeof content === 'string' ? (
            <div className="whitespace-pre-wrap break-words">{formatRichText(content)}</div>
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
}

// Simple helper to replace **bold** text with bold spans
function formatRichText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
