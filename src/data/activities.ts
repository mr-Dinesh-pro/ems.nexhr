import { ActivityItem, HRNotification } from "@/types";

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: "ACT-01",
    type: "employee_joined",
    title: "New employee onboarded",
    description: "Tanvi Gokhale joined Engineering as Full Stack Engineer (Bengaluru).",
    timestamp: "Today, 10:15 AM",
    actor: "Ananya Sharma",
  },
  {
    id: "ACT-02",
    type: "leave_submitted",
    title: "Leave request submitted",
    description: "Priya Menon requested 5 days Annual Leave (14 Dec – 18 Dec).",
    timestamp: "Today, 09:42 AM",
    actor: "Priya Menon",
  },
  {
    id: "ACT-03",
    type: "attendance_marked",
    title: "Morning attendance synced",
    description: "219 employees checked in across Bengaluru, Mumbai & Hyderabad hubs.",
    timestamp: "Today, 09:30 AM",
    actor: "Biometric Sync",
  },
  {
    id: "ACT-04",
    type: "payroll_processed",
    title: "November payroll batch processed",
    description: "Monthly disbursement completed for 213 employees; 35 pending/in review.",
    timestamp: "Yesterday, 06:10 PM",
    actor: "Vikramaditya Nair",
  },
  {
    id: "ACT-05",
    type: "profile_updated",
    title: "Employee profile updated",
    description: "Sanya Mirza-Rao promoted to Senior Product Designer in Engineering.",
    timestamp: "29 Nov, 04:20 PM",
    actor: "Arjun Malhotra",
  },
  {
    id: "ACT-06",
    type: "leave_submitted",
    title: "Leave request approved",
    description: "Aditya Joshi's Annual Leave (30 Nov – 04 Dec) approved by Sales Lead.",
    timestamp: "28 Nov, 02:50 PM",
    actor: "Siddharth Kulkarni",
  },
];

export const INITIAL_NOTIFICATIONS: HRNotification[] = [
  {
    id: "NOTIF-1",
    title: "7 Leave Requests Awaiting Approval",
    message: "Priya Menon, Ishaan Chatterjee, and 5 others have pending requests.",
    time: "18m ago",
    read: false,
    href: "/leaves",
  },
  {
    id: "NOTIF-2",
    title: "Payroll Pending Verification",
    message: "35 November 2026 salary disbursements are marked Pending or Processing.",
    time: "2h ago",
    read: false,
    href: "/payroll",
  },
  {
    id: "NOTIF-3",
    title: "3 Candidates Selected for Offer",
    message: "Niharika Deshmukh, Shruti Bhandari, and Malavika Iyer await offer release.",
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
