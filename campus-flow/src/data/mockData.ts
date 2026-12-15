import type { DashboardStats } from "../types";
import type { Assignment } from "../types";

const upcomingAssignments: Assignment[] = [
  {
    id: 1,
    title: "React Project Submission",
    subject: "Web Development",
    dueDate: "2026-12-18",
    status: "pending",
    priority: "high"
  },
  {
    id: 2,
    title: "Database Assignment",
    subject: "DBMS",
    dueDate: "2026-12-20",
    status: "pending",
    priority: "medium"
  },
  {
    id: 3,
    title: "JavaScript Practical",
    subject: "JavaScript",
    dueDate: "2026-12-22",
    status: "pending",
    priority: "low"
  }
];
const dashboardStats: DashboardStats = {
  totalAssignments: 10,
  completedAssignments: 7,
  pendingAssignments: 3,
  attendancePercentage: 85,
  upcomingExams: 2
};

export { dashboardStats,upcomingAssignments };