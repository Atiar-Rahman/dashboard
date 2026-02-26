import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
    Menu,
    X,
    LayoutDashboard,
    Users,
    Settings,
    LogOut
} from "lucide-react";

const AdminDashBoardLayout = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="h-screen flex bg-gray-100 overflow-hidden">

            {/* Overlay (Mobile) */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed md:static top-0 left-0
          h-screen w-64
          bg-gray-900 text-gray-200
          z-50 transform transition-transform duration-300
          flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
            >
                {/* Header */}
                <div className="p-5 text-2xl font-bold border-b border-gray-700 flex justify-between items-center">
                    Admin Panel
                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(false)}
                    >
                        <X />
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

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

                </nav>

                {/* Bottom Sign Out Button */}
                <div className="p-4 border-t border-gray-700">
                    <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded transition">
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Section */}
            <div className="flex-1 flex flex-col w-full">

                {/* Navbar */}
                <header className="bg-white shadow p-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <button
                            className="md:hidden mr-4"
                            onClick={() => setIsOpen(true)}
                        >
                            <Menu />
                        </button>
                        <h1 className="text-xl font-semibold">Admin Dashboard</h1>
                    </div>

                    <img
                        src="https://i.pravatar.cc/40"
                        alt="admin"
                        className="w-10 h-10 rounded-full"
                    />
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashBoardLayout;