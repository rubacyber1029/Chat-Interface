import { useState } from 'react';
import { useLocation } from 'wouter';
import { Bot, Lock, User } from 'lucide-react';

export default function LoginPage() {
  const [, navigate] = useLocation();
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId.trim() || !password.trim()) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/data.json');
      const json = await res.json();
      const employees: { id: string; password: string }[] = json?.employees ?? [];

      const match = employees.find(
        (emp) =>
          emp.id.toUpperCase() === employeeId.trim().toUpperCase() &&
          emp.password === password.trim()
      );

      if (match) {
        localStorage.setItem('loggedInEmployeeId', match.id.toUpperCase());
        navigate('/');
      } else {
        setError('بيانات الدخول غير صحيحة، حاول مرة أخرى.');
      }
    } catch {
      setError('حدث خطأ أثناء الاتصال، يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-[100dvh] w-full flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-50 font-sans p-4"
    >
      <div className="w-full max-w-sm">

        {/* الشعار والعنوان */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-bl from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg text-white mb-4">
            <Bot size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">مساعد الموارد البشرية</h1>
          <p className="text-sm text-gray-500 mt-1">سجّل دخولك للوصول إلى بيانات راتبك</p>
        </div>

        {/* بطاقة تسجيل الدخول */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <form onSubmit={handleLogin} className="flex flex-col gap-5">

            {/* حقل رقم الموظف */}
            <div className="flex flex-col gap-2">
              <label htmlFor="employeeId" className="text-sm font-semibold text-gray-700">
                رقم الموظف
              </label>
              <div className="relative">
                <span className="absolute top-1/2 -translate-y-1/2 right-3.5 text-gray-400 pointer-events-none">
                  <User size={17} />
                </span>
                <input
                  id="employeeId"
                  type="text"
                  value={employeeId}
                  onChange={(e) => {
                    setEmployeeId(e.target.value);
                    setError('');
                  }}
                  placeholder="مثال: EMP001"
                  dir="ltr"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-10 pl-4 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-all text-right"
                  autoComplete="username"
                  autoFocus
                />
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                كلمة المرور
              </label>
              <div className="relative">
                <span className="absolute top-1/2 -translate-y-1/2 right-3.5 text-gray-400 pointer-events-none">
                  <Lock size={17} />
                </span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-10 pl-4 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-all"
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* رسالة الخطأ */}
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 text-center">
                {error}
              </div>
            )}

            {/* زر تسجيل الدخول */}
            <button
              type="submit"
              disabled={isLoading || !employeeId.trim() || !password.trim()}
              className="w-full rounded-xl bg-gradient-to-l from-indigo-500 to-violet-600 text-white font-semibold py-3.5 text-[15px] hover:opacity-90 active:scale-[.98] disabled:opacity-50 transition-all shadow-md shadow-violet-200 mt-1"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  جاري التحقق...
                </span>
              ) : (
                'تسجيل الدخول'
              )}
            </button>

          </form>
        </div>

        {/* تذييل */}
        <p className="text-center text-[11px] text-gray-400 mt-6 tracking-wide uppercase">
          نظام الرواتب السري — الموارد البشرية
        </p>

      </div>
    </div>
  );
}
