import axios from "axios";
import React, { useState } from "react";

// import Use navigate
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  // Logic for loggin in.....
  // we need emial and the password
  // we create Hooks first() email, passwortd loading error)

  const [email, setEmail] = useState(""); // captutres email input
  const [password, setPassword] = useState(""); // captures the password
  const [loading, setLoading] = useState(false); // no loading
  const [error, setError] = useState(null); //no error initially
  // hook use navigate

  const navigate = useNavigate();

  // create a function that handles the submission
  // call that function within my form

  async function handlesubmission(e) {
    // handles how log in happens
    // prevent form reload

    e.preventDefault();
    setLoading(true);
    setError(null);

    //  take the captured data and dend it to the backend
    // use error handling method to capture your errors if they occur

    try {
      // try to login
      const response = await axios.post(
        "https://schoolbackend-kbhx.onrender.com/api/auth/login",
        { email, password }
      );
      // is the data you get when the server responds
      console.log(response.data);

      // Stores this data in our browser for futer use(send  more request).

      // we will store user data, token, role,whole user object

      const role = response.data.role; //users role
      const user = response.data; //entire reponse object
      const token = response.data.token; // unique ticket for each user(each user uses this to make request to the server)

      console.log(role);
      console.log(user);
      console.log(token);

      // local storage=> Storage for our data for future access and use

      localStorage.setItem("token", token); // means put this things for me and it needs a key and a value

      localStorage.setItem("role", role);

      localStorage.setItem("user", JSON.stringify(user));

      // navigate and capture errors
      if (!token) {
        setError("Login Failed contact system support");
      }

      // if someone has a role or token redirect to the respective dashboard

      // we need a hook called use Navigate() to redirect

      if (role === "admin") {
        if (role === "admin") {
          navigate("/admin");
        }
      } else if (role === "student") {
        navigate("/student");
      } else if (role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/");
      }
    } catch (error) {
      setError("Login Failed, Please try again!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)", minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4 border-0"
        style={{ width: "400px", borderRadius: "15px", background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="text-center mb-4">
          <i className="fas fa-user-graduate fa-4x mb-3" style={{color: "var(--primary-color)"}}></i>
          <h4 className="fw-bold text-dark">Welcome Back!</h4>
          <p className="text-muted">Login to continue to your dashboard</p>
        </div>

        {error && (
          <div className="alert alert-danger p-2 text-center">{error}</div>
        )}

        <form onSubmit={handlesubmission}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold text-dark">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control rounded-pill border-0 shadow-sm"
              style={{padding: "12px 20px", fontSize: "16px"}}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold text-dark">Password</label>
            <input
              type="password"
              id="password"
              className="form-control rounded-pill border-0 shadow-sm"
              style={{padding: "12px 20px", fontSize: "16px"}}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="rememberMe" />
              <label className="form-check-label text-muted" htmlFor="rememberMe">
                Remember Me
              </label>
            </div>
            <a href="#" className="text-decoration-none" style={{color: "var(--primary-color)"}}>Forgot Password?</a>
          </div>

          <button
            className="btn w-100 rounded-pill my-3 fw-bold"
            type="submit"
            disabled={loading}
            style={{background: "linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)", border: "none", color: "white", padding: "12px", fontSize: "16px", transition: "transform 0.2s"}}
            onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="text-center mt-3">
          <p className="text-muted">Don't have an account? <a href="#" className="text-decoration-none fw-semibold" style={{color: "var(--primary-color)"}}>Sign Up</a></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
