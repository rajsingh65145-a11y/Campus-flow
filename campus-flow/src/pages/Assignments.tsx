import { useState,useEffect  } from "react";
import type { FormEvent } from "react";
import type { Assignment } from "../types";
import { upcomingAssignments } from "../data/mockData";
import "./Assignments.css";

// useState ke neeche, component ke andar

const Assignments = () => {
  
const [assignments, setAssignments] = useState<Assignment[]>(() => {
  try {
    // LocalStorage se saved data read karo
    const saved = localStorage.getItem("assignments");

    // Data available hai toh parse karo, otherwise default data
    return saved ? JSON.parse(saved) : upcomingAssignments;
  } catch (error) {
    // Invalid JSON hone par default data return karo
    console.error("Error loading assignments:", error);

    return upcomingAssignments;
  }
});

useEffect(() => {
  localStorage.setItem("assignments", JSON.stringify(assignments));
}, [assignments]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Toggle assignment status
  const toggleStatus = (id: number) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "pending" ? "completed" : "pending",
            }
          : item
      )
    );
  };

  // Reset and close form
  const resetForm = () => {
    setTitle("");
    setSubject("");
    setDueDate("");
    setPriority("medium");
    setEditingId(null);
    setIsFormOpen(false);
  };

  // Fill form with selected assignment
  const handleEdit = (assignment: Assignment) => {
    setEditingId(assignment.id);
    setTitle(assignment.title);
    setSubject(assignment.subject);
    setDueDate(assignment.dueDate);
    setPriority(assignment.priority);
    setIsFormOpen(true);
  };

  // Create or update assignment
  const handleAddAssignment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingId !== null) {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, title, subject, dueDate, priority }
            : item
        )
      );
    } else {
      const newAssignment: Assignment = {
        id: Date.now(),
        title,
        subject,
        dueDate,
        status: "pending",
        priority,
      };

      setAssignments((prev) => [...prev, newAssignment]);
    }

    resetForm();
  };

  const handleDelete = (id: number) => {
  if (!window.confirm("Delete this assignment?")) return;

  setAssignments((prev) => prev.filter((item) => item.id !== id));

  // Agar wahi assignment edit ho raha tha, toh form band karo
  if (editingId === id) {
    resetForm();
  }
};
  return (
    <div className="assignments-page">
      {/* Page Header */}
      <div className="page-container">
        <div>
          <h1>Assignments</h1>
          <p>Manage your college assignments here.</p>
        </div>

        <button
          type="button"
          className="add-assignment-btn"
          onClick={() => (isFormOpen ? resetForm() : setIsFormOpen(true))}
        >
          {isFormOpen ? "Close Form" : "+ Add Assignment"}
        </button>
      </div>

      {/* Assignment Form */}
      {isFormOpen && (
        <form className="assignment-form" onSubmit={handleAddAssignment}>
          <h2>
            {editingId !== null ? "Edit Assignment" : "Create New Assignment"}
          </h2>

          <div className="form-group">
            <label htmlFor="title">Assignment Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter assignment title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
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
          </div>

          <button type="submit" className="save-assignment-btn">
            {editingId !== null ? "Update Assignment" : "Save Assignment"}
          </button>
        </form>
      )}

      {/* Assignments List */}
      <div className="assignments-list">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card">
            <h3>{assignment.title}</h3>
            <p>{assignment.subject}</p>

            <span className="assignment-date">Due: {assignment.dueDate}</span>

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

              <button type="button" onClick={() => handleEdit(assignment)}>
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(assignment.id)}>
  Delete
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;