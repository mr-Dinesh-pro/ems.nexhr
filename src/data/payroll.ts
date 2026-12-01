import { INITIAL_EMPLOYEES } from "@/data/employees";
import { PAYROLL_MONTHS } from "@/lib/constants";
import { PaymentStatus, PayrollRecord } from "@/types";

function buildPayrollForMonth(month: string, monthIdx: number): PayrollRecord[] {
  return INITIAL_EMPLOYEES.map((emp, idx) => {
    const monthlyGross = Math.round(emp.salary / 12);
    // KSA standard breakdown: 65% Basic + 25% Housing + 10% Transport
    const basicSalary = Math.round(monthlyGross * 0.65);
    const housingAllowance = Math.round(monthlyGross * 0.25);
    const allowances = monthlyGross - basicSalary;
    // KSA GOSI employee contribution: 9.75% of (Basic + Housing)
    const deductions = Math.round((basicSalary + housingAllowance) * 0.0975);
    const netSalary = basicSalary + allowances - deductions;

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
      deductions,
      netSalary,
      paymentStatus,
      paidOn: paymentStatus === "Paid" ? `${month}-28` : undefined,
    };
  });
}

export const INITIAL_PAYROLL: PayrollRecord[] = PAYROLL_MONTHS.flatMap(
  (m, idx) => buildPayrollForMonth(m.value, idx)
);
