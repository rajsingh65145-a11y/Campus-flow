import StatCard from "../components/StatCard";
import "./Dashboard.css";
import { dashboardStats } from "../data/mockData";

import {
  ClipboardList,
  CheckCircle,
  Clock,
  GraduationCap,
  CalendarDays,
  
} from "lucide-react";
const Dashboard = () => {
  return (
    <>
    <div className="dashboard-container">
      <h1>Dashboard</h1>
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
    
    </div>
    
    </>
  )
}

export default Dashboard
