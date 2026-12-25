

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Assignments from "./pages/Assignments";
import Timetable from "./pages/Timetable";
import Attendance from "./pages/Attendance";
import { AppProvider } from "./context/AppContext";
import Notes from "./pages/Notes";
import Calendar from "./pages/Calendar";

import { Routes, Route } from "react-router-dom";

import "./App.css";

const App = () => {
  return (
    <>
    <AppProvider>
      <div className="app-layout">
      <Sidebar/>

      <div className="main-content">
        <Header />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/calendar" element={<Calendar />} />
          </Routes>
        </main>
      </div>
    </div>
    </AppProvider>
    </>
  );
};

export default App;