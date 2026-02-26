import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
    const [theme, setTheme] = useState("light"); // default theme

    // Save theme to localStorage
    useEffect(() => {
        document.querySelector("html").setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        // Example: light → dark → corporate → synthwave etc.
        const themes = ["light", "dark", "cupcake", "corporate", "synthwave"];
        const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    const navlinks = (
        <>
            <li>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-semibold" : ""
                    }
                >
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-semibold" : ""
                    }
                >
                    About
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                        isActive ? "text-primary font-semibold" : ""
                    }
                >
                    Contact
                </NavLink>
            </li>
            <li>
                <button
                    onClick={toggleTheme}
                    className="btn btn-outline btn-sm md:hidden"
                    title="Change Theme"
                >
                    Theme: {theme}
                </button>
            </li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-md px-4 lg:px-10 sticky top-0 z-50">

            {/* Navbar Start */}
            <div className="navbar-start">
                {/* Mobile Dropdown */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 z[1] p-2 shadow bg-base-100 rounded-box w-52"
                    >
                        {navlinks}
                    </ul>
                </div>

                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-primary">
                    MyApp
                </Link>
            </div>

            {/* Navbar Center */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    {navlinks}
                </ul>
            </div>

            {/* Navbar End */}
            <div className="navbar-end flex items-center gap-2">
                {/* Theme Switch Button */}
                <button
                    onClick={toggleTheme}
                    className="btn btn-outline btn-sm hidden sm:inline-flex"
                    title="Change Theme"
                >
                    Theme: {theme}
                </button>

                <Link to="/login" className="btn btn-outline btn-primary btn-sm">
                    Login
                </Link>
                <Link to="/admin" className="btn btn-primary btn-sm">
                    Dashboard
                </Link>
            </div>
        </div>
    );
};

export default Navbar;