import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Admission CRM</h1>

            <div className="space-x-4">
                <NavLink to="/" className={({ isActive }) =>
                    isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
                }>
                    Dashboard
                </NavLink>

                <NavLink to="/program" className={({ isActive }) =>
                    isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
                }>
                    Program
                </NavLink>

                <NavLink to="/applicant" className={({ isActive }) =>
                    isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
                }>
                    Applicant
                </NavLink>
                <NavLink to="/allocate" className={({ isActive }) =>
                    isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
                }>
                    Allocate
                </NavLink>
                <NavLink to="/applicants-list" className={({ isActive }) =>
                    isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
                }>
                    Applicants List
                </NavLink>
            </div>
        </div>
    );
}

export default Navbar;