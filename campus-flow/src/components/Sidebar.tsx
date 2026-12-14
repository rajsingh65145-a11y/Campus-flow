import {
    LayoutDashboard,
    ClipboardList,
    CalendarDays,
    GraduationCap,
    BookOpen,
    Calendar,
    Menu,
    X
} from "lucide-react";
import "./Sidebar.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        {
            name: "Dashboard",
            path: "/",
            icon: LayoutDashboard
        },
        {
            name: "Assignments",
            path: "/assignments",
            icon: ClipboardList
        },
        {
            name: "Timetable",
            path: "/timetable",
            icon: CalendarDays
        },
        {
            name: "Attendance",
            path: "/attendance",
            icon: GraduationCap
        },
        {
            name: "Notes",
            path: "/notes",
            icon: BookOpen
        },
        {
            name: "Calendar",
            path: "/calendar",
            icon: Calendar
        }
    ];

    const handleSelect = (path: string) => {
        navigate(path);
        setIsOpen(false);
    };

    return (
        <>
            {!isOpen && (
                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open sidebar"
                >
                    <Menu />
                </button>
            )}

            {isOpen && (
                <div
                    className="sidebar-backdrop"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`sidebar ${isOpen ? "open" : ""}`}>
                <div className="sidebar-brand">
                    <GraduationCap />
                    <h2>CampusFlow</h2>

                    <button
                        type="button"
                        className="close-sidebar"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X />
                    </button>
                </div>

                <ul className="sidebar-nav">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <button
                                type="button"
                                className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                                onClick={() => handleSelect(item.path)}
                            >
                                <item.icon />
                                <span>{item.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>
        </>
    );
};

export default Sidebar;
