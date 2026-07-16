import { useEffect, useState } from 'react';

// Types
export interface SalaryDetails {
  basic: number;
  bonus: number;
  deductions: number;
  net: number;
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

export interface Message {
  id: string;
  role: 'bot' | 'user';
  content: string;
  isFormattedText?: boolean;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function useChatbot() {
  const [data, setData] = useState<EmployeeData[] | null>(null);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => res.json())
      .then((json) => {
        if (json && json.employees) {
          setData(json.employees);
        }
      })
      .catch((err) => console.error("Failed to load employee data", err));
  }, []);

  const processQuery = (userInput: string): string => {
    if (!data) return "I'm still loading my data, please try again in a moment.";

    // 1. Find employee ID
    const empIdMatch = userInput.match(/EMP\d{3}/i);
    const foundEmpId = empIdMatch ? empIdMatch[0].toUpperCase() : null;

    // 2. Find year
    const yearMatch = userInput.match(/2024|2025/);
    const foundYear = yearMatch ? yearMatch[0] : null;

    // 3. Find month
    const words = userInput.toLowerCase().split(/\s+/);
    let foundMonth = null;
    
    // Check full or partial month names
    for (const m of MONTHS) {
      const lowerM = m.toLowerCase();
      // Only match if the word is at least 3 chars of the month to avoid tiny false positives
      for (const w of words) {
        if (w.length >= 3 && lowerM.startsWith(w)) {
          foundMonth = m;
          break;
        }
      }
      if (foundMonth) break;
    }

    if (!foundEmpId) {
      return "Please include your employee number (e.g., EMP001), a month, and a year.";
    }

    const employee = data.find((e) => e.id === foundEmpId);
    if (!employee) {
      return `I couldn't find an employee with ID ${foundEmpId}. Please check and try again.`;
    }

    if (!foundMonth || !foundYear) {
      return `I found employee ${employee.name}, but please include both a month and a year to get salary details.`;
    }

    const yearData = employee.salary[foundYear];
    if (!yearData) {
      return `No salary data available for ${foundMonth} ${foundYear} for employee ${employee.name}.`;
    }

    const monthData = yearData[foundMonth];
    if (!monthData) {
      return `No salary data available for ${foundMonth} ${foundYear} for employee ${employee.name}.`;
    }

    // Format rich response
    const formatCurrency = (val: number) => `$${val.toLocaleString()}`;
    
    return `📋 Salary Details for **${employee.name}** (${employee.id})\n🏢 ${employee.department} — ${employee.position}\n\n📅 ${foundMonth} ${foundYear}\n─────────────────────\n💰 Basic Salary:   ${formatCurrency(monthData.basic)}\n🎁 Bonus:          ${formatCurrency(monthData.bonus)}\n📉 Deductions:     ${formatCurrency(monthData.deductions)}\n✅ Net Salary:     ${formatCurrency(monthData.net)}`;
  };

  return { processQuery, isDataLoaded: data !== null };
}
