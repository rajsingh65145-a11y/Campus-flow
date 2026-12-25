import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Assignment } from "../types";
import { upcomingAssignments } from "../data/mockData";
import { AppContext } from "./context";

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    try {
      const saved = localStorage.getItem("assignments");
      return saved ? JSON.parse(saved) : upcomingAssignments;
    } catch (error) {
      console.error("Error loading assignments:", error);
      return upcomingAssignments;
    }
  });

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  return (
    <AppContext.Provider value={{ assignments, setAssignments }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;