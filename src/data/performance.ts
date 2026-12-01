import { INITIAL_EMPLOYEES } from "@/data/employees";
import { PerformanceRating, PerformanceRecord, ReviewStatus } from "@/types";

function getRatingFromScore(score: number): PerformanceRating {
  if (score >= 90) return "Outstanding";
  if (score >= 80) return "Exceeds Expectations";
  if (score >= 68) return "Meets Expectations";
  return "Needs Improvement";
}

const FEEDBACK_TEMPLATES = [
  "Consistently delivers high-impact milestones ahead of schedule and mentors junior teammates.",
  "Strong cross-functional ownership during Q3 product launches with measurable velocity gains.",
  "Reliable execution on sprint commitments; recommended to deepen architectural documentation.",
  "Demonstrates exceptional stakeholder alignment and proactive problem solving under pressure.",
  "Steady operational discipline; focus next quarter on automating recurring reporting workflows.",
];

export const INITIAL_PERFORMANCE: PerformanceRecord[] = INITIAL_EMPLOYEES.slice(
  0,
  40
).map((emp, idx) => {
  const score =
    idx < 6
      ? 91 + (idx % 7)
      : idx % 9 === 0
        ? 64 + (idx % 5)
        : 74 + ((idx * 7) % 23);

  const reviewStatus: ReviewStatus =
    idx % 5 === 0
      ? "Pending"
      : idx % 7 === 0
        ? "In Progress"
        : "Completed";

  const totalGoals = 5;
  const goalsCompleted =
    score >= 90 ? 5 : score >= 80 ? 4 : score >= 70 ? 3 : 2;

  return {
    id: `PRF-${emp.id}`,
    employeeId: emp.id,
    employeeName: emp.fullName,
    department: emp.department,
    designation: emp.designation,
    score,
    rating: getRatingFromScore(score),
    lastReviewDate:
      reviewStatus === "Pending"
        ? "2026-06-15"
        : `2026-11-${String(10 + (idx % 18)).padStart(2, "0")}`,
    reviewStatus,
    reviewer: emp.manager,
    goalsCompleted,
    totalGoals,
    feedback: FEEDBACK_TEMPLATES[idx % FEEDBACK_TEMPLATES.length],
  };
});
