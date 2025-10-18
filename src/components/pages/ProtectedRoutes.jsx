import React from "react";
import { Navigate, replace, useNavigate } from "react-router-dom";

const ProtectedRoutes = ({ children, requiredRole }) => {
  // render based on role
  // check if someone is logged in or not
  // get users data from localstorage
  let user = JSON.parse(localStorage.getItem("user")|| "null");
  const token = localStorage.getItem("token");

  // Check if user is logged in or not
  if (!token || !user) {
    // navigate("/", { replace: true });
    <Navigate to="/login" replace/>
  }

  //   try and catch for error

  // Role mismatch/matching=Required role should be navigated to the correct dashboard
  if (requiredRole && user.role !== requiredRole) {
    if (user.role === "student") return <Navigate to="/student" replace/>;
    if (user.role === "teacher") return <Navigate to="/teacher" replace/>;
    if (user.role === "admin") return <Navigate to="/admin" replace/>;

    return <Navigate to="/login" replace/>;
  }

  //   After everything is checked render the respective component
  return children;
};

export default ProtectedRoutes;