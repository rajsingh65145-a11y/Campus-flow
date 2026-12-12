import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
  suffix?: string; // Optional suffix for the value
}
const StatCard = ({
  title,
  value,
  icon,
  color,
  suffix = "",
}: StatCardProps) => {    
  return (
    <div  className="stat-card" style={{ backgroundColor: color }}>
      <div>{icon}</div>
      <h3>{title}</h3>
      <p>{value}{suffix}</p>
    </div>
  )
}

export default StatCard
