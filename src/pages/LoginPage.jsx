import { useState } from "react";
import { FaWallet } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";
import logo from "../assets/image.png";
import "../styles/Login.css";

function LoginPage() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.email.trim()) nextErrors.email = "Email is required";
    if (!formData.password) {
      nextErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    toast.success("Login successful!");
    navigate("/");
  };

  return (
    <div className={`login-page ${theme}`}>
      <div className="login-left">
        <img src={logo} alt="Expense Tracker logo" />
        <h1>Personal Expense Tracker</h1>
        <p>Track, manage &amp; control your daily expenses easily</p>
      </div>
      <div className="login-right">
        <div className="login-card">
          <div className="header-row">
            <FaWallet className="login-icon" />
            <h3 className="app-title">Welcome Back</h3>
          </div>
          <h2 className="login-title">Login Now!</h2>
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="login-name">Name</label>
            <input
              id="login-name"
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="validation">{errors.name}</p>}

            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="validation">{errors.email}</p>}

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="validation">{errors.password}</p>}

            <button type="submit" className="signin-btn">
              SIGN IN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
