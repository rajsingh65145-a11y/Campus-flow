 export interface Assignment {
    id:number;
    title:string;
    subject:string;
    dueDate:string;
     status: "pending" | "completed";
  priority: "low" | "medium" | "high"

}

export interface Student {
    id:number;
    name:string;
    email:string;
    course:string;
    semester:number;
}

export interface DashboardStats {
  totalAssignments: number;
  completedAssignments: number;
  pendingAssignments: number;
  attendancePercentage: number;
  upcomingExams: number;
}

