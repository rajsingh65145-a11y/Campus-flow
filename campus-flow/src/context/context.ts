import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Assignment } from "../types";

export interface AppContextType {
  assignments: Assignment[];
  setAssignments: Dispatch<SetStateAction<Assignment[]>>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
