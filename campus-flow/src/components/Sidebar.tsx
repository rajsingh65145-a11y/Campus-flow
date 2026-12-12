import {
    LayoutDashboard,
    ClipboardList,
    CalendarDays,
    GraduationCap,
    BookOpen,
    Calendar,
    Menu,
    X
} from "lucide-react"
import "./Sidebar.css";
import { useState } from "react";
const Sidebar = () => {

    const [isOpen, setIsOpen] = useState(false)
    const navItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Tasks",
            icon: ClipboardList
        },
        {
            name: "Events",
            icon: CalendarDays
        },
        {
            name: "Courses",
            icon: GraduationCap
        },
        {
            name: "Resources",
            icon: BookOpen
        },
        {
            name: "Calendar",
            icon: Calendar
        }
    ]
    return (
        <div  className={`sidebar ${isOpen ? "open" : ""}`}>
            <div  className="sidebar-brand" >
                
                {<GraduationCap />}
                <h2>Campus flow</h2>

            </div>
            <ul className="sidebar-nav">
                {navItems.map((item) => (
                    <li key={item.name} 
                    className={`nav-item ${item.name === "Dashboard" ? "active" : ""}`}>
                        <item.icon />
                        <span>{item.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Sidebar
