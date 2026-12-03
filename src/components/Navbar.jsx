import { FaMoon, FaSun } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const logout = (event) => {
    event.preventDefault();
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className={`main-container ${theme}`}>
      <div className="nav-container">
        <div>
          <h1>ExpenseTracker</h1>
        </div>
        <nav className="nav-link" aria-label="Main navigation">
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `links ${isActive ? "nav-active" : ""}`
                }
              >
                Home
              </NavLink>
            </li>
          </ul>
          <ul>
            <li>
              <NavLink
                to="/add-expense"
                className={({ isActive }) =>
                  `links ${isActive ? "nav-active" : ""}`
                }
              >
                Add Expense
              </NavLink>
            </li>
          </ul>
          <ul>
            <li>
              <NavLink
                to="/expense-items"
                className={({ isActive }) =>
                  `links ${isActive ? "nav-active" : ""}`
                }
              >
                Expense Items
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            onClick={toggleTheme}
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>
          <a href="/login" className="links logout-btn" onClick={logout}>
            Logout
          </a>
        </div>
      </div>
    </div>
  );
}
