import { ActivityItem, HRNotification } from "@/types";

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: "ACT-01",
    type: "employee_joined",
    title: "New employee onboarded",
    description: "Joud Al-Hazmi joined Engineering as Full Stack Engineer (Riyadh).",
    timestamp: "Today, 10:15 AM",
    actor: "Noura Al-Qahtani",
  },
  {
    id: "ACT-02",
    type: "leave_submitted",
    title: "Leave request submitted",
    description: "Lama Al-Mutairi requested 5 days Annual Leave (14 Dec – 18 Dec).",
    timestamp: "Today, 09:42 AM",
    actor: "Lama Al-Mutairi",
  },
  {
    id: "ACT-03",
    type: "attendance_marked",
    title: "Morning attendance synced",
    description: "219 employees checked in across Riyadh, Jeddah & Khobar hubs.",
    timestamp: "Today, 08:30 AM",
    actor: "Biometric Sync",
  },
  {
    id: "ACT-04",
    type: "payroll_processed",
    title: "November Mudad WPS payroll processed",
    description: "Monthly SARIE disbursement completed for 213 employees; 35 pending/in review.",
    timestamp: "Yesterday, 05:10 PM",
    actor: "Tariq Al-Otaibi",
  },
  {
    id: "ACT-05",
    type: "profile_updated",
    title: "Employee profile updated",
    description: "Amal Al-Rashid promoted to Senior Product Designer in Engineering.",
    timestamp: "29 Nov, 04:20 PM",
    actor: "Faisal Al-Harbi",
  },
  {
    id: "ACT-06",
    type: "leave_submitted",
    title: "Leave request approved",
    description: "Sultan Al-Shehri's Annual Leave (30 Nov – 04 Dec) approved by Sales Lead.",
    timestamp: "28 Nov, 02:50 PM",
    actor: "Khalid Al-Ghamdi",
  },
];

export const INITIAL_NOTIFICATIONS: HRNotification[] = [
  {
    id: "NOTIF-1",
    title: "7 Leave Requests Awaiting Approval",
    message: "Lama Al-Mutairi, Bader Al-Mansour, and 5 others have pending requests.",
    time: "18m ago",
    read: false,
    href: "/leaves",
  },
  {
    id: "NOTIF-2",
    title: "Mudad WPS Payroll Pending Verification",
    message: "35 November 2026 salary disbursements are marked Pending or Processing.",
    time: "2h ago",
    read: false,
    href: "/payroll",
  },
  {
    id: "NOTIF-3",
    title: "3 Candidates Selected for Offer",
    message: "Aljohara Al-Sudairi, Shahad Al-Sulaiti, and Lina Al-Gosaibi await offer release.",
    time: "5h ago",
    read: false,
    href: "/recruitment",
  },
  {
    id: "NOTIF-4",
    title: "Q4 Performance Reviews Due",
    message: "8 appraisal reviews are still pending completion this cycle.",
    time: "1d ago",
    read: true,
    href: "/performance",
  },
];
