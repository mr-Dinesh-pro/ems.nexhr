import { INITIAL_EMPLOYEES } from "@/data/employees";
import { PAYROLL_MONTHS } from "@/lib/constants";
import { PaymentStatus, PayrollRecord } from "@/types";

function buildPayrollForMonth(month: string, monthIdx: number): PayrollRecord[] {
  return INITIAL_EMPLOYEES.map((emp, idx) => {
    const monthlyGross = Math.round(emp.salary / 12);
    const basicSalary = Math.round(monthlyGross * 0.52);
    const allowances = Math.round(monthlyGross * 0.48);
    const pfAndTax = Math.round(monthlyGross * 0.14) + 200;
    const netSalary = basicSalary + allowances - pfAndTax;

    let paymentStatus: PaymentStatus = "Paid";
    if (monthIdx === 0) {
      if (idx % 14 === 5) paymentStatus = "Pending";
      else if (idx % 11 === 4) paymentStatus = "Processing";
    }

    return {
      id: `PAY-${month}-${emp.id}`,
      employeeId: emp.id,
      employeeName: emp.fullName,
      department: emp.department,
      designation: emp.designation,
      month,
      basicSalary,
      allowances,
      deductions: pfAndTax,
      netSalary,
      paymentStatus,
      paidOn: paymentStatus === "Paid" ? `${month}-28` : undefined,
    };
  });
}

export const INITIAL_PAYROLL: PayrollRecord[] = PAYROLL_MONTHS.flatMap(
  (m, idx) => buildPayrollForMonth(m.value, idx)
);
