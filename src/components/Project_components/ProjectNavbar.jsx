import { NavLink } from "react-router-dom";

const ProjectNavbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-(--primary) font-medium"
      : "text-(--text-secondary) hover:text-(--primary) transition-colors duration-300";

  return (
    <nav className="bg-(--bg-primary) px-6 py-4 border-b border-(--border)">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="text-xl font-bold text-(--text-primary)">
          dhruv-rajput
        </div>

        {/* Navigation */}
        <ul className="flex text-base items-center gap-6">
          <li>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/projects" className={linkClass}>
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink to="/upcomingprojects" className={linkClass}>
              Upcoming
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default ProjectNavbar;