// WHY A PROTECTED ROUTE?
// If a user tries to access a page like "/transactions" but they are not logged in,
// we want to instantly kick them back to the "/login" page.
// This component acts like a security guard. We wrap it around all our private dashboard pages.

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = () => {
  // WHY useSelector?
  // We use this hook to extract data from our Redux store. Here, we are checking
  // our authSlice to see if the user is authenticated.
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  // If they are not logged in, use the React Router <Navigate> component
  // to redirect them to the login page immediately.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // WHY <Outlet />?
  // If they ARE logged in, we render the <Outlet />.
  // Outlet is a placeholder from React Router that renders whatever child route they were trying to visit.
  return <Outlet />;
};

export default ProtectedRoute;
