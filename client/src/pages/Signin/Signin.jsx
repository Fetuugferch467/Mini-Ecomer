import { useState } from "react";
import "./Signin.css";
import signinServes from "../../services/SigninServese";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function SigninForm() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
 const navigate = useNavigate();
  function handleChange(e) {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await signinServes(loginData,navigate);
  }

  return (
    <div className="signin-container">
      <h3>Sign In</h3>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={loginData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={loginData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        {/* Signup link */}
        <p className="signup-text">
          Don’t have an account?{" "}
          <Link to="/signup" className="signup-link">Signup</Link>
        </p>
      </form>
    </div>
  );
}
