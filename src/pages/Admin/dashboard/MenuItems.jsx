
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Settings,
} from "lucide-react";
const MenuItems = () => {
    return (
        <div>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `flex items-center gap-3 p-2 rounded transition ${isActive
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-800 hover:text-white"
                    }`
                }
            >
                <LayoutDashboard size={18} />
                Home
            </NavLink>

            <NavLink
                to="/admin"
                className={({ isActive }) =>
                    `flex items-center gap-3 p-2 rounded transition ${isActive
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-800 hover:text-white"
                    }`
                }
            >
                <LayoutDashboard size={18} />
                Dashboard
            </NavLink>

            <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                    `flex items-center gap-3 p-2 rounded transition ${isActive
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-800 hover:text-white"
                    }`
                }
            >
                <Users size={18} />
                Users
            </NavLink>

            <NavLink
                to="/admin/settings"
                className={({ isActive }) =>
                    `flex items-center gap-3 p-2 rounded transition ${isActive
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-800 hover:text-white"
                    }`
                }
            >
                <Settings size={18} />
                Settings
            </NavLink>
        </div>
    );
};

export default MenuItems;