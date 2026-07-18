// WHY BROWSER ROUTER?
// In an old-school website, clicking a link loads a whole new HTML page from the server.
// With React Router (BrowserRouter), the page never reloads. React just swaps out the 
// components instantly. This makes the dashboard feel incredibly fast.

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

// A temporary Dashboard placeholder until we build the real one in Phase 3
const TemporaryDashboard = () => {
  const dispatch = useDispatch();
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-slate-800 mb-4">Dashboard (Phase 3)</h1>
      <p className="text-slate-500 mb-8">You successfully bypassed the security guard!</p>

      <button
        onClick={() => dispatch(logout())}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
      >
        Logout
      </button>
    </div>
  );
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      {/* WHY ROUTES? It looks through all its children <Route> elements to find the best match for the current URL */}
      <Routes>

        {/* Public Route: Anyone can see this */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes: Wraps all our private pages inside the ProtectedRoute component */}
        <Route element={<ProtectedRoute />}>
          {/* When the user goes to "/", load the temporary dashboard */}
          <Route path="/" element={<TemporaryDashboard />} />

          {/* We will add /wallets, /transactions, etc. here later */}
        </Route>

        {/* Fallback Route: If they type a URL that doesn't exist, send them to the root */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
