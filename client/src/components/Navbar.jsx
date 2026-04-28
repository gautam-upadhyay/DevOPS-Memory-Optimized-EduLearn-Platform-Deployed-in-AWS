import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const linkClass = ({ isActive }) =>
  `relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "text-indigo-600 bg-indigo-50"
      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
  }`;

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/60">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" onClick={closeMenu}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-110">
            <GraduationCap size={20} />
          </span>
          <span className="text-lg font-bold text-slate-900">
            Edu<span className="gradient-text">Learn</span>
          </span>
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 md:hidden"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Navigation */}
        <div
          className={`absolute left-0 right-0 top-16 glass border-b border-slate-200/60 p-4 shadow-lg md:static md:flex md:flex-1 md:items-center md:justify-between md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none ${
            isOpen ? "block animate-fade-in" : "hidden md:flex"
          }`}
        >
          <div className="flex flex-col gap-1 md:ml-8 md:flex-row md:items-center">
            <NavLink to="/courses" className={linkClass} onClick={closeMenu}>
              <BookOpen size={16} className="inline mr-1 -mt-0.5" />
              Courses
            </NavLink>
            {user && (
              <NavLink to="/dashboard" className={linkClass} onClick={closeMenu}>
                <LayoutDashboard size={16} className="inline mr-1 -mt-0.5" />
                Dashboard
              </NavLink>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={linkClass} onClick={closeMenu}>
                <ShieldCheck size={16} className="inline mr-1 -mt-0.5" />
                Admin
              </NavLink>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2 md:mt-0 md:flex-row md:items-center md:gap-3">
            {user ? (
              <>
                <span className="rounded-xl bg-gradient-to-r from-indigo-50 to-violet-50 px-4 py-2 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-100">
                  {user.name}
                </span>
                <button
                  type="button"
                  className="btn-ghost text-slate-500"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost" onClick={closeMenu}>
                  <LogIn size={16} />
                  Login
                </Link>
                <Link to="/signup" className="btn-primary !py-2.5 !px-5" onClick={closeMenu}>
                  <UserPlus size={16} />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
