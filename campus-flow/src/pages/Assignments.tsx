import { useState } from "react";
import type { Assignment } from "../types";
import type { FormEvent } from "react";
import { upcomingAssignments } from "../data/mockData";
import "./Assignments.css";

const Assignments = () => {
  const [assignments, setAssignments] =
    useState<Assignment[]>(upcomingAssignments);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editing, setEditing] = useState<number | null>(null)

  const [priority, setPriority] = useState<
    "low" | "medium" | "high"
  >("medium");

  const [isFormOpen, setIsFormOpen] = useState(false);

  // Toggle assignment status
  const toggleStatus = (id: number) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "pending"
                  ? "completed"
                  : "pending",
            }
          : item
      )
    );
  };

  // Create new assignment
  const handleAddAssignment = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const newAssignment: Assignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "pending",
      priority,
    };

    setAssignments((prev) => [...prev, newAssignment]);

    // Reset form
    setTitle("");
    setSubject("");
    setDueDate("");
    setPriority("medium");

    // Close form
    setIsFormOpen(false);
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
          onClick={() => setIsFormOpen(!isFormOpen)}
        >
          {isFormOpen ? "Close Form" : "+ Add Assignment"}
        </button>
      </div>

      {/* Assignment Form */}
      {isFormOpen && (
        <form
          className="assignment-form"
          onSubmit={handleAddAssignment}
        >
          <h2>Create New Assignment</h2>

          {/* Title */}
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

          {/* Subject */}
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

          {/* Due Date */}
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

          {/* Priority */}
          <div className="form-group">
            <label htmlFor="priority">Priority</label>

            <select
              id="priority"
              value={priority}
              onChange={(e) =>
                setPriority(
                  e.target.value as "low" | "medium" | "high"
                )
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button
            type="submit"
            className="save-assignment-btn"
          >
            Save Assignment
          </button>
        </form>
      )}

      {/* Assignments List */}
      <div className="assignments-list">
        {assignments.map((assignment) => (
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
              <button
                type="button"
                className={`status-badge ${assignment.status}`}
                onClick={() => toggleStatus(assignment.id)}
              >
                {assignment.status}
              </button>

              <span
                className={`priority-badge ${assignment.priority}`}
              >
                {assignment.priority} priority
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Assignments;