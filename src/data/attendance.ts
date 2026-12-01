import { INITIAL_EMPLOYEES } from "@/data/employees";
import { ATTENDANCE_DATES } from "@/lib/constants";
import { AttendanceRecord, AttendanceStatus } from "@/types";

function buildAttendanceForDate(date: string, dateOffset: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const absentTarget = dateOffset === 0 ? 11 : 9 + (dateOffset % 4);
  const lateTarget = dateOffset === 0 ? 14 : 10 + (dateOffset % 6);
  let absentUsed = 0;
  let lateUsed = 0;

  INITIAL_EMPLOYEES.forEach((emp, index) => {
    let status: AttendanceStatus = "Present";

    if (emp.status === "On Leave") {
      status = "On Leave";
    } else if (
      absentUsed < absentTarget &&
      (index + dateOffset * 7) % 19 === 3
    ) {
      status = "Absent";
      absentUsed += 1;
    } else if (
      lateUsed < lateTarget &&
      (index + dateOffset * 5) % 15 === 2
    ) {
      status = "Late";
      lateUsed += 1;
    }

    let checkIn: string | null = null;
    let checkOut: string | null = null;
    let workingHours = "0h 00m";

    if (status === "Present") {
      const minOffset = (index * 7 + dateOffset * 3) % 28;
      const hour = minOffset < 10 ? "08" : "09";
      const mins = minOffset < 10 ? 45 + minOffset : minOffset - 10;
      checkIn = `${hour}:${String(mins).padStart(2, "0")} AM`;
      checkOut =
        dateOffset === 0 && index % 4 === 0
          ? null
          : `06:${String(10 + (index % 35)).padStart(2, "0")} PM`;
      workingHours = checkOut ? `9h ${String(12 + (index % 25)).padStart(2, "0")}m` : "In Progress";
    } else if (status === "Late") {
      const lateMins = 36 + ((index * 3 + dateOffset) % 23);
      checkIn = `09:${String(lateMins).padStart(2, "0")} AM`;
      checkOut =
        dateOffset === 0 && index % 3 === 0
          ? null
          : `06:${String(25 + (index % 30)).padStart(2, "0")} PM`;
      workingHours = checkOut ? `8h ${String(15 + (index % 25)).padStart(2, "0")}m` : "In Progress";
    }

    records.push({
      id: `ATT-${date}-${emp.id}`,
      employeeId: emp.id,
      employeeName: emp.fullName,
      department: emp.department,
      date,
      checkIn,
      checkOut,
      workingHours,
      status,
    });
  });

  return records;
}

export const INITIAL_ATTENDANCE: AttendanceRecord[] = ATTENDANCE_DATES.flatMap(
  (date, idx) => buildAttendanceForDate(date, idx)
);
