import React from 'react';
import { Bot, User } from 'lucide-react';
import { SalaryPayload } from '../lib/chatbot';

interface MessageBubbleProps {
  role: 'bot' | 'user';
  content: React.ReactNode;
  salaryData?: SalaryPayload; // بيانات الراتب المنظمة (اختيارية)
}

export function MessageBubble({ role, content, salaryData }: MessageBubbleProps) {
  const isBot = role === 'bot';

  return (
    /*
     * تخطيط RTL:
     * - رسائل البوت: تظهر على اليمين (justify-end في RTL = يسار بصرياً) ← لا،
     *   في RTL نبقي البوت على اليسار البصري باستخدام dir="ltr" على صف الرسالة
     *   حتى يبقى التخطيط البصري كما هو (بوت يسار، مستخدم يمين).
     */
    <div
      dir="ltr"
      className={`animate-message flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-6`}
    >
      <div
        className={`flex max-w-[90%] sm:max-w-[78%] ${
          isBot ? 'flex-row' : 'flex-row-reverse'
        } items-end gap-3`}
      >
        {/* أيقونة الشخصية */}
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm
            ${
              isBot
                ? 'bg-white border border-gray-100 text-primary'
                : 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white'
            }`}
        >
          {isBot ? <Bot size={18} /> : <User size={18} />}
        </div>

        {/* فقاعة الرسالة */}
        <div
          dir="rtl"
          className={`relative shadow-sm text-[14.5px] leading-relaxed
            ${
              isBot
                ? 'bg-white text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100/50'
                : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl rounded-br-sm'
            }`}
        >
          {/* عرض بطاقة الراتب المنظمة إن وُجدت */}
          {salaryData ? (
            <SalaryCard salaryData={salaryData} />
          ) : typeof content === 'string' ? (
            <div className="px-5 py-3.5 whitespace-pre-wrap break-words text-right">
              {formatRichText(content)}
            </div>
          ) : (
            /* مؤشر التفكير أو محتوى ReactNode */
            <div className="px-5 py-3.5">{content}</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==============================
// بطاقة تفاصيل الراتب
// ==============================
function SalaryCard({ salaryData }: { salaryData: SalaryPayload }) {
  const { employee, monthAr, year, salary, totalDeductions } = salaryData;

  const formatCurrency = (val: number) =>
    `${val.toLocaleString('ar-SA')} ﷼`;

  return (
    <div className="px-5 py-4 min-w-[280px] sm:min-w-[340px]">

      {/* رأس البطاقة: معلومات الموظف */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">📋</span>
          <div>
            <p className="font-bold text-gray-900 text-[15px] leading-snug">
              {employee.name}
            </p>
            <p className="text-xs text-gray-400 font-medium">{employee.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1.5">
          <span>🏢</span>
          <span>{employee.department}</span>
          <span className="text-gray-300">—</span>
          <span>{employee.position}</span>
        </div>
      </div>

      {/* تسمية الشهر والسنة */}
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
        <span className="text-base">📅</span>
        <span className="font-semibold text-primary text-[14px]">
          {monthAr} {year}
        </span>
      </div>

      {/* تفاصيل الراتب */}
      <div className="space-y-2.5 mb-4">
        <SalaryRow icon="💰" label="الراتب الأساسي" value={formatCurrency(salary.basic)} />
        <SalaryRow icon="🎁" label="العلاوة" value={formatCurrency(salary.bonus)} />
        <SalaryRow
          icon="📉"
          label="إجمالي الخصومات"
          value={formatCurrency(totalDeductions)}
          valueClass="text-red-500 font-semibold"
        />

        {/* خط فاصل قبل صافي الراتب */}
        <div className="border-t border-dashed border-gray-200 pt-2.5">
          <SalaryRow
            icon="✅"
            label="صافي الراتب"
            value={formatCurrency(salary.net)}
            valueClass="text-emerald-600 font-bold text-[15px]"
            labelClass="font-bold text-gray-900"
          />
        </div>
      </div>

      {/* تفاصيل الخصومات */}
      {salary.detections && salary.detections.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-600 mb-2.5 flex items-center gap-1.5">
            <span>🔍</span>
            تفاصيل الخصومات
          </p>
          <div className="rounded-xl overflow-hidden border border-gray-100">
            {/* رأس الجدول */}
            <div className="grid grid-cols-3 bg-gray-50 px-3 py-2 text-[11px] font-bold text-gray-500 uppercase tracking-wide">
              <span>السبب</span>
              <span className="text-center">التاريخ</span>
              <span className="text-left">المبلغ</span>
            </div>
            {/* صفوف الخصومات */}
            {salary.detections.map((item, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-3 px-3 py-2.5 text-[12.5px] items-center
                  ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                  ${idx !== salary.detections!.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <span className="text-gray-700 font-medium">{item.reason}</span>
                <span className="text-center text-gray-400 text-[11.5px]" dir="ltr">
                  {formatDate(item.date)}
                </span>
                <span className="text-left text-red-500 font-semibold">
                  {item.amount.toLocaleString('ar-SA')} ﷼
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────
// مكون صف الراتب
// ──────────────────────────────────────────
function SalaryRow({
  icon,
  label,
  value,
  valueClass = 'text-gray-800 font-medium',
  labelClass = 'text-gray-600',
}: {
  icon: string;
  label: string;
  value: string;
  valueClass?: string;
  labelClass?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span className="text-base w-5 text-center">{icon}</span>
        <span className={`text-[13px] ${labelClass}`}>{label}</span>
      </div>
      <span className={`text-[13.5px] tabular-nums ${valueClass}`} dir="ltr">
        {value}
      </span>
    </div>
  );
}

// ──────────────────────────────────────────
// تنسيق التاريخ: YYYY-MM-DD → DD/MM/YYYY
// ──────────────────────────────────────────
function formatDate(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  return dateStr;
}

// ──────────────────────────────────────────
// تنسيق النص: **bold** → <strong>
// ──────────────────────────────────────────
function formatRichText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
