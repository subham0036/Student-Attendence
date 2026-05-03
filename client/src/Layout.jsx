import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand__logo">SA</span>
          <div>
            <h1>Student Attendance</h1>
            <p>MERN Stack</p>
          </div>
        </div>
        <nav className="menu">
          <NavLink className={({ isActive }) => `menu__link ${isActive ? "menu__link--active" : ""}`} to="/" end>
            Dashboard
          </NavLink>
          <NavLink className={({ isActive }) => `menu__link ${isActive ? "menu__link--active" : ""}`} to="/students">
            Students
          </NavLink>
          <NavLink
            className={({ isActive }) => `menu__link ${isActive ? "menu__link--active" : ""}`}
            to="/attendance"
          >
            Attendance
          </NavLink>
          <NavLink className={({ isActive }) => `menu__link ${isActive ? "menu__link--active" : ""}`} to="/reports">
            Reports
          </NavLink>
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
