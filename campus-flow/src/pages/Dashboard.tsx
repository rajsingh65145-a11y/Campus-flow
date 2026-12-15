
import StatCard from "../components/StatCard";
import "./Dashboard.css";

import {
  dashboardStats,
  upcomingAssignments,
} from "../data/mockData";

import {
  ClipboardList,
  CheckCircle,
  Clock,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

const Dashboard = () => {
  const completionPercentage =
  dashboardStats.totalAssignments > 0
    ? (dashboardStats.completedAssignments /
        dashboardStats.totalAssignments) * 100
    : 0;
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Assignments"
          value={dashboardStats.totalAssignments}
          icon={<ClipboardList />}
          color="#EEF2FF"
        />

        <StatCard
          title="Completed"
          value={dashboardStats.completedAssignments}
          icon={<CheckCircle />}
          color="#DCFCE7"
        />

        <StatCard
          title="Pending"
          value={dashboardStats.pendingAssignments}
          icon={<Clock />}
          color="#FEF3C7"
        />

        <StatCard
          title="Attendance"
          value={dashboardStats.attendancePercentage}
          icon={<GraduationCap />}
          color="#F3E8FF"
          suffix="%"
        />

        <StatCard
          title="Upcoming Exams"
          value={dashboardStats.upcomingExams}
          icon={<CalendarDays />}
          color="#DBEAFE"
        />
      </div>


    {/* Assignment Progress */}
<div className="progress-section">
  <h2>Assignment Progress</h2>

  <div className="progress-info">
    <span>Completed Assignments</span>
    <span>{Math.round(completionPercentage)}%</span>
  </div>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${completionPercentage}%` }}
    />
  </div>

  <p>
    {dashboardStats.completedAssignments} out of{" "}
    {dashboardStats.totalAssignments} assignments completed
  </p>
</div>
      {/* Upcoming Assignments */}
      <div className="upcoming-section">
        <h2>Upcoming Assignments</h2>

        <div className="assignments-list">
          {upcomingAssignments.map((assignment) => (
            <div
              key={assignment.id}
              className="assignment-card"
            >
              <h3>{assignment.title}</h3>

              <p>{assignment.subject}</p>

             <span className="assignment-date">
  Due: {assignment.dueDate}
</span>

<div className="assignment-badges">
  <span className={`status-badge ${assignment.status}`}>
    {assignment.status}
  </span>

  <span className={`priority-badge ${assignment.priority}`}>
    {assignment.priority} priority
  </span>
</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
