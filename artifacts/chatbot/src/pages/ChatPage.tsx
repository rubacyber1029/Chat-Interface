import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { SendHorizontal, Bot, LogOut } from 'lucide-react';
import { MessageBubble } from '../components/MessageBubble';
import { TypingIndicator } from '../components/TypingIndicator';
import { useChatbot, Message } from '../lib/chatbot';

export default function ChatPage() {
  const [, navigate] = useLocation();

  // ── التحقق من تسجيل الدخول ──────────────────────────────
  const loggedInEmployeeId = localStorage.getItem('loggedInEmployeeId') ?? '';

  useEffect(() => {
    if (!loggedInEmployeeId) {
      navigate('/login');
    }
  }, [loggedInEmployeeId, navigate]);

  const { processQuery, isDataLoaded, currentEmployee } = useChatbot(loggedInEmployeeId);

  // رسالة الترحيب الشخصية (تُحدَّث بمجرد تحميل بيانات الموظف)
  const [welcomeUpdated, setWelcomeUpdated] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'bot',
      content: 'مرحبًا 👋 أنا مساعد الموارد البشرية الذكي. اكتب الشهر والسنة لعرض تفاصيل راتبك.',
    },
  ]);

  // تحديث رسالة الترحيب باسم الموظف بعد تحميل البيانات
  useEffect(() => {
    if (currentEmployee && !welcomeUpdated) {
      setMessages([
        {
          id: 'welcome',
          role: 'bot',
          content: `مرحبًا ${currentEmployee.name} 👋 أنا مساعد الموارد البشرية الذكي. اكتب الشهر والسنة لعرض تفاصيل راتبك.`,
        },
      ]);
      setWelcomeUpdated(true);
    }
  }, [currentEmployee, welcomeUpdated]);

  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // التمرير التلقائي إلى آخر رسالة
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  // تركيز حقل الإدخال عند التحميل
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInEmployeeId');
    navigate('/login');
  };

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text || isThinking) return;

    // إضافة رسالة المستخدم
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    // معالجة الرد مع تأخير لمحاكاة التفكير
    setTimeout(() => {
      const result = processQuery(text);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: result.text,
        salaryData: result.salaryData,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);

      // إعادة التركيز على حقل الإدخال
      setTimeout(() => inputRef.current?.focus(), 10);
    }, 1200 + Math.random() * 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  // لا تعرض شيئاً حتى يتحقق من تسجيل الدخول
  if (!loggedInEmployeeId) return null;

  return (
    /* dir="rtl" لجعل الواجهة من اليمين إلى اليسار */
    <div dir="rtl" className="flex flex-col h-[100dvh] w-full bg-background items-center font-sans">
      <div className="w-full h-full max-w-4xl flex flex-col bg-background sm:shadow-2xl relative overflow-hidden">

        {/* شريط العنوان */}
        <header className="flex-none h-16 sm:h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-bl from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm text-white">
              <Bot size={22} />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 text-lg leading-tight">
                مساعد الموارد البشرية
              </h1>
              <p className="text-xs font-medium text-emerald-600 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                متاح الآن
              </p>
            </div>
          </div>

          {/* زر تسجيل الخروج */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
            title="تسجيل الخروج"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">خروج</span>
          </button>
        </header>

        {/* منطقة الرسائل القابلة للتمرير */}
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
              salaryData={msg.salaryData}
            />
          ))}

          {/* مؤشر التفكير */}
          {isThinking && (
            <MessageBubble role="bot" content={<TypingIndicator />} />
          )}
        </main>

        {/* شريط الإدخال الثابت */}
        <div className="absolute bottom-0 w-full p-4 sm:p-6 bg-gradient-to-t from-background via-background/95 to-transparent pt-12">
          <div className="relative max-w-3xl mx-auto flex items-center shadow-lg rounded-full bg-white border border-gray-100 p-1.5 group focus-within:ring-2 focus-within:ring-primary/20 transition-all">

            {/* زر الإرسال (على اليسار في RTL) */}
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isThinking || !isDataLoaded}
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary transition-all active:scale-95"
              data-testid="button-send"
              aria-label="إرسال الرسالة"
            >
              <SendHorizontal size={20} />
            </button>

            {/* حقل الإدخال */}
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isThinking || !isDataLoaded}
              placeholder="اكتب الشهر والسنة... مثال: مارس 2025"
              className="flex-1 bg-transparent px-4 sm:px-6 py-3 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none disabled:opacity-50 text-right"
              data-testid="input-chat"
              dir="rtl"
            />
          </div>

          {/* تذييل الصفحة */}
          <div className="text-center mt-3">
            <p className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
              نظام الرواتب السري — الموارد البشرية
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
