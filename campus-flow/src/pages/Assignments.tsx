import { useState } from "react";
import type { Assignment } from "../types";
import { upcomingAssignments } from "../data/mockData";

const Assignments = () => {
  const [assignments, setAssignments] = useState<Assignment[]>(upcomingAssignments);
  const [title, setTitle] = useState("")
  const [subject, setSubject] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [priority, setPriority] = useState<"low"|"medium"|"high">("medium")
  const [isFormOpen, setIsFormOpen] = useState(false);

  const toggleStatus = (id: number) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "pending" ? "completed" : "pending" }
          : item
      )
    );
  };

  return (
    <>
      <div className="page-container">
        <h1>Assignments</h1>
        <p>Manage your college assignments here.</p>
      </div>

      <button onClick={() => setIsFormOpen(!isFormOpen)}>
         {isFormOpen ? "Close Form" : "Add Assignment"}
</button>


{isFormOpen &&(
          <form>
            <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input type="text" value={subject} onChange={(e)=>setSubject(e.target.value)} />
            <input type="date" value={dueDate} onChange={(e)=>setDueDate(e.target.value)} />
             <label htmlFor="priority">Priority</label>

<select
  id="priority"
  value={priority}
  onChange={(e) =>
    setPriority(e.target.value as "low" | "medium" | "high")
  }
>
  <option value="low">Low</option>
  <option value="medium">Medium</option>
  <option value="high">High</option>
</select>            
          </form>
        )}
  Add Assignment
      <div className="assignments-list">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card">
            <h3>{assignment.title}</h3>
            <p>{assignment.subject}</p>

            <span className="assignment-date">
              Due: {assignment.dueDate}
            </span>

            <div className="assignment-badges">
              <button
                type="button"
                className={`status-badge ${assignment.status}`}
                onClick={() => toggleStatus(assignment.id)}
              >
                {assignment.status}
              </button>

              <span className={`priority-badge ${assignment.priority}`}>
                {assignment.priority} priority
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Assignments;