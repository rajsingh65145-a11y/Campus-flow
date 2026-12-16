import { useState } from "react";
import type { Assignment } from "../types";
import { upcomingAssignments } from "../data/mockData";

const Assignments = () => {
  const [assignments, setAssignments] = useState<Assignment[]>(upcomingAssignments);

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