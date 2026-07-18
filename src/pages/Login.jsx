// WHY REACT, USESTATE, and USEDISPATCH?
// 'useState' lets us keep track of what the user is typing in the email/password fields before they submit.
// 'useDispatch' is a Redux hook that lets us send (dispatch) an action to our store (like loginSuccess).
// 'useNavigate' from React Router lets us programmatically redirect the user to the dashboard after they log in.
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../redux/slices/authSlice';
import { FiLock, FiMail } from 'react-icons/fi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // WHY PREVENT DEFAULT?
  // By default, submitting an HTML form causes the browser to refresh the entire page.
  // In a Single Page Application (React), we prevent that and handle the submission ourselves.
  const handleLogin = (e) => {
    e.preventDefault();

    // In a real app, we would call an API here. For now, we simulate a successful login.
    const fakeToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake_token";
    const fakeUser = { name: "Investigator", email };

    // Dispatch the action to save user/token in Redux and localStorage
    dispatch(loginSuccess({ user: fakeUser, token: fakeToken }));

    // Redirect to the dashboard
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Container for the login card */}
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">

        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Merkle Dashboard</h1>
          <p className="text-slate-500">Sign in to your compliance account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="text-slate-400" />
              </div>
              <input
                type="email"
                required
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="investigator@merklescience.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="text-slate-400" />
              </div>
              <input
                type="password"
                required
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors duration-200 shadow-sm"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
