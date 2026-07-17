import { useEffect, useState } from 'react';

// ==============================
// أنواع البيانات (Data Types)
// ==============================

export interface DeductionItem {
  reason: string;   // السبب
  date: string;     // التاريخ
  amount: number;   // المبلغ
}

export interface SalaryDetails {
  basic: number;
  bonus: number;
  net: number;
  detections?: DeductionItem[];
}

export interface EmployeeData {
  id: string;
  name: string;
  department: string;
  position: string;
  salary: {
    [year: string]: {
      [month: string]: SalaryDetails;
    };
  };
}

// بيانات الراتب المنظمة للعرض
export interface SalaryPayload {
  employee: { id: string; name: string; department: string; position: string };
  monthAr: string;  // اسم الشهر بالعربية
  year: string;
  salary: SalaryDetails;
  totalDeductions: number; // إجمالي الخصومات المحسوب
}

// نوع الرسالة
export interface Message {
  id: string;
  role: 'bot' | 'user';
  content: string;           // نص الرسالة
  salaryData?: SalaryPayload; // بيانات الراتب المنظمة (للرسائل المنسقة فقط)
}

// ==============================
// ثوابت الأشهر (Month constants)
// ==============================

// ربط أسماء الأشهر العربية بمفاتيح JSON الإنجليزية
const ARABIC_MONTHS: { ar: string; arPartials: string[]; en: string }[] = [
  { ar: 'يناير',   arPartials: ['يناير', 'ينا'],       en: 'January'   },
  { ar: 'فبراير',  arPartials: ['فبراير', 'فبر'],      en: 'February'  },
  { ar: 'مارس',    arPartials: ['مارس', 'مار'],        en: 'March'     },
  { ar: 'أبريل',   arPartials: ['أبريل', 'ابريل', 'أبر', 'ابر'], en: 'April'  },
  { ar: 'مايو',    arPartials: ['مايو', 'ماي'],        en: 'May'       },
  { ar: 'يونيو',   arPartials: ['يونيو', 'يون'],       en: 'June'      },
  { ar: 'يوليو',   arPartials: ['يوليو', 'يول'],       en: 'July'      },
  { ar: 'أغسطس',   arPartials: ['أغسطس', 'اغسطس', 'أغس', 'اغس'], en: 'August' },
  { ar: 'سبتمبر',  arPartials: ['سبتمبر', 'سبت'],      en: 'September' },
  { ar: 'أكتوبر',  arPartials: ['أكتوبر', 'اكتوبر', 'أكت', 'اكت'], en: 'October' },
  { ar: 'نوفمبر',  arPartials: ['نوفمبر', 'نوف'],      en: 'November'  },
  { ar: 'ديسمبر',  arPartials: ['ديسمبر', 'ديس'],      en: 'December'  },
];

// أسماء الأشهر الإنجليزية (لقبول المدخلات الإنجليزية أيضاً)
const ENGLISH_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// ==============================
// دوال مساعدة (Helpers)
// ==============================

/** تحويل الأرقام العربية الهندية إلى أرقام غربية */
function normalizeNumerals(text: string): string {
  return text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

/** تنسيق المبلغ المالي */
function formatCurrency(val: number): string {
  return `${val.toLocaleString('ar-SA')} ﷼`;
}

// ==============================
// الـ Hook الرئيسي (Main Hook)
// ==============================

export function useChatbot() {
  const [data, setData] = useState<EmployeeData[] | null>(null);

  // جلب بيانات الموظفين من data.json
  useEffect(() => {
    fetch('/data.json')
      .then((res) => res.json())
      .then((json) => {
        if (json?.employees) setData(json.employees);
      })
      .catch((err) => console.error('فشل تحميل بيانات الموظفين', err));
  }, []);

  /**
   * معالجة استعلام المستخدم وإرجاع رد النص وبيانات الراتب المنظمة
   */
  const processQuery = (userInput: string): { text: string; salaryData?: SalaryPayload } => {
    if (!data) {
      return { text: 'جاري تحميل البيانات، يرجى المحاولة مرة أخرى بعد لحظة.' };
    }

    const normalized = normalizeNumerals(userInput.trim());

    // ── 1. استخراج رقم الموظف ─────────────────────────────────
    const empIdMatch = normalized.match(/EMP\d{3}/i);
    const foundEmpId = empIdMatch ? empIdMatch[0].toUpperCase() : null;

    if (!foundEmpId) {
      return {
        text: 'يرجى تضمين رقم الموظف (مثال: EMP001) مع الشهر والسنة للحصول على تفاصيل الراتب.',
      };
    }

    const employee = data.find((e) => e.id === foundEmpId);
    if (!employee) {
      return {
        text: `لم أتمكن من العثور على موظف برقم ${foundEmpId}. يرجى التحقق من الرقم والمحاولة مجدداً.`,
      };
    }

    // ── 2. استخراج السنة ─────────────────────────────────────
    const yearMatch = normalized.match(/20\d{2}/);
    const foundYear = yearMatch ? yearMatch[0] : null;

    // ── 3. استخراج الشهر (عربي أو إنجليزي) ──────────────────
    let foundMonthEn: string | null = null;
    let foundMonthAr: string | null = null;

    // البحث في الأسماء العربية أولاً
    for (const monthObj of ARABIC_MONTHS) {
      for (const partial of monthObj.arPartials) {
        if (normalized.includes(partial)) {
          foundMonthEn = monthObj.en;
          foundMonthAr = monthObj.ar;
          break;
        }
      }
      if (foundMonthEn) break;
    }

    // إذا لم يُوجد شهر عربي، ابحث في الأسماء الإنجليزية
    if (!foundMonthEn) {
      const lowerInput = normalized.toLowerCase();
      for (const m of ENGLISH_MONTHS) {
        const lowerM = m.toLowerCase();
        if (lowerInput.includes(lowerM.slice(0, 3))) {
          foundMonthEn = m;
          foundMonthAr = ARABIC_MONTHS.find((x) => x.en === m)?.ar ?? m;
          break;
        }
      }
    }

    if (!foundMonthEn || !foundYear) {
      return {
        text: `وجدت الموظف **${employee.name}**، لكن يرجى تحديد الشهر والسنة للحصول على تفاصيل الراتب.`,
      };
    }

    // ── 4. البحث عن بيانات الراتب ────────────────────────────
    const yearData = employee.salary[foundYear];
    if (!yearData) {
      return {
        text: `لا تتوفر بيانات راتب للموظف **${employee.name}** في سنة ${foundYear}.`,
      };
    }

    const monthData = yearData[foundMonthEn];
    if (!monthData) {
      return {
        text: `لا تتوفر بيانات راتب للموظف **${employee.name}** في شهر ${foundMonthAr} ${foundYear}.`,
      };
    }

    // ── 5. حساب إجمالي الخصومات من قائمة التفاصيل ───────────
    const totalDeductions =
      monthData.detections && monthData.detections.length > 0
        ? monthData.detections.reduce((sum, d) => sum + d.amount, 0)
        : 0;

    const payload: SalaryPayload = {
      employee: {
        id: employee.id,
        name: employee.name,
        department: employee.department,
        position: employee.position,
      },
      monthAr: foundMonthAr!,
      year: foundYear,
      salary: monthData,
      totalDeductions,
    };

    return {
      text: `تفاصيل راتب ${employee.name} (${employee.id}) لشهر ${foundMonthAr} ${foundYear}`,
      salaryData: payload,
    };
  };

  return { processQuery, isDataLoaded: data !== null };
}
