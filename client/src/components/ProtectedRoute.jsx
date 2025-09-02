import React from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../auth";

function Protected({ children, role }) {
  if (!isLoggedIn()) return <Navigate to="/" />;
  if (role && getRole() !== role) return <Navigate to="/" />;
  return children;
}

export default Protected;
