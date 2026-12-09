import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}
const StatCard = ({ title, value, icon, color }: StatCardProps) => {
    
  return (
    <div style={{ backgroundColor: color }}>
      <div>{icon}</div>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  )
}

export default StatCard
