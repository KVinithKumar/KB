import {
  FaHome,
  FaUserPlus,
  FaUsers,
  FaChartBar,
  FaMoneyBillWave,
  FaCog,
  FaChevronLeft,
  FaChevronRight,
  FaTasks,
  FaCalendarAlt,
  FaBell,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Sidebar = ({
  isOpen = true,
  isCollapsed = false,
  toggleCollapse = () => {},
}) => {
  const navigate = useNavigate();

  // ✅ Get current user role
  const storedUser = JSON.parse(localStorage.getItem("users"));
  const role = storedUser?.role || "Guest";

  const { theme } = useContext(ThemeContext);

  // This itemClass is already correct and includes hover styles
  const itemClass = (active) =>
    `flex items-center gap-3 px-5 py-3 transition-all duration-300 
     border-l-4 ${
       active
         ? `${theme === "dark" ? "bg-slate-800 text-blue-300 border-blue-500" : "bg-gray-100 text-blue-700 border-blue-700"}`
         : `${theme === "dark" ? "border-transparent hover:bg-slate-800 hover:text-blue-300 hover:border-blue-500" : "border-transparent hover:bg-gray-100 hover:text-blue-700 hover:border-blue-700"}`
     } whitespace-nowrap`;

  const Title = ({ children }) => (
    <div
      className={`px-5 pt-4 pb-2 text-[11px] uppercase tracking-[0.08em] transition-all duration-300 ${
        isCollapsed ? "hidden" : "block"
      } ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
    >
      {children}
    </div>
  );

  const Item = ({ icon: Icon, label, active }) => (
    <div className={itemClass(active)}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      {!isCollapsed && <span className="menu-text">{label}</span>}
    </div>
  );

  // single dashboard path based on role
  const dashboardPath =
    role === "director"
      ? "/director"
      : role === "hr"
      ? "/hr"
      : role === "project managers"
      ? "/pm"
      : role === "employee"
      ? "/employee"
      : "/";

  return (
    <aside
      className={`h-screen transition-all duration-300 ease-in-out ${isCollapsed ? "w-16" : "w-64"} hidden md:flex flex-col fixed top-0 left-0 z-40
       ${theme === "dark" ? "bg-slate-900 text-gray-200 shadow-[2px_0_10px_rgba(0,0,0,0.6)]" : "bg-white text-gray-800 shadow-[2px_0_10px_rgba(0,0,0,0.05)]"}`}
    >
      {/* MAIN NAV */}
      <Title>Main Navigation</Title>

      {/* ✅ UPDATED: Added the 'end' prop to prevent partial matching */}
      <div className="mt-6">
        <NavLink to={dashboardPath} className="w-full text-left" end>
          {({ isActive }) => (
            <Item icon={FaHome} label="Dashboard" active={isActive} />
          )}
        </NavLink>
      </div>

      {/* ✅ Role-specific sections */}
      {role === "director" && (
        <>
          <NavLink to="/director/create-employee" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaUserPlus} label="Create Employee" active={isActive} />
            )}
          </NavLink>
          <NavLink to="/director/HrCredentials" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaUserPlus}
                label="Create Hr Credentials"
                active={isActive}
              />
            )}
          </NavLink>
          <NavLink to="/director/manage-team" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaUsers} label="Manage Team" active={isActive} />
            )}
          </NavLink>
          <Title>Reports</Title>
          <NavLink to="/director/performance" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaChartBar} label="Performance" active={isActive} />
            )}
          </NavLink>
          <NavLink to="/director/financials" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaMoneyBillWave}
                label="Financials"
                active={isActive}
              />
            )}
          </NavLink>
        </>
      )}

      {role === "hr" && (
        <>
          <NavLink to="/hr/add-credentials" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaUserPlus}
                label="Add Credentials"
                active={isActive}
              />
            )}
          </NavLink>
          <NavLink to="/hr/employee-records" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaUsers}
                label="Employee Records"
                active={isActive}
              />
            )}
          </NavLink>
          <NavLink to="/hr/pm-records" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaUsers} label="pm records" active={isActive} />
            )}
          </NavLink>
        </>
      )}

      {role === "project managers" && (
        <>
          <NavLink to="/pm/my-team" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaUsers} label="My Team" active={isActive} />
            )}
          </NavLink>
          <NavLink to="/pm/reports" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaChartBar}
                label="Project Reports"
                active={isActive}
              />
            )}
          </NavLink>
        </>
      )}

      {role === "employee" && (
        <>
          <Title>Employee Panel</Title>

          <NavLink to="/employee/my-profile" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaUser} label="My Profile" active={isActive} />
            )}
          </NavLink>

          <NavLink to="/employee/tasks" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaTasks} label="Tasks / Projects" active={isActive} />
            )}
          </NavLink>

          <NavLink to="/employee/leave-application" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaCalendarAlt}
                label="Leave Application"
                active={isActive}
              />
            )}
          </NavLink>

          <NavLink to="/employee/holiday-list" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaCalendarAlt} label="Holiday List" active={isActive} />
            )}
          </NavLink>

          <NavLink to="/employee/notices" className="w-full text-left">
            {({ isActive }) => (
              <Item
                icon={FaBell}
                label="Important Notices"
                active={isActive}
              />
            )}
          </NavLink>

          <NavLink to="/employee/messenger" className="w-full text-left">
            {({ isActive }) => (
              <Item icon={FaEnvelope} label="Messenger" active={isActive} />
            )}
          </NavLink>
        </>
      )}

      {/* SETTINGS */}
      <Title>Settings</Title>
      <NavLink to="/settings" className="w-full text-left">
        {({ isActive }) => (
          <Item icon={FaCog} label="Account Settings" active={isActive} />
        )}
      </NavLink>

      {/* COLLAPSE TOGGLE */}
      <button
        type="button"
        onClick={toggleCollapse}
        className="mt-auto w-full flex justify-end px-5 py-4 transition text-gray-500 hover:text-gray-700"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <FaChevronRight className="w-4 h-4" />
        ) : (
          <FaChevronLeft className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
};

export default Sidebar;