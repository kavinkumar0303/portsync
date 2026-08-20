import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Anchor, ShieldAlert, Lock, Mail, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination
  const from = location.state?.from?.pathname || "/dashboard";

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !employeeId || !password) {
      setError("Please fill out all credentials fields.");
      return;
    }

    setLoading(true);
    try {
      await login(email, employeeId);
      navigate(from, { replace: true });
    } catch (err) {
      setError("Invalid employee ID or email configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await login("ops.supervisor@portsync.com", "EMP-2026-042");
      navigate(from, { replace: true });
    } catch (err) {
      setError("Demo authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col md:flex-row select-none">
      {/* Left side: Brand Identity Panel */}
      <div className="md:w-1/2 bg-gradient-to-br from-brand-primary via-brand-primary to-shadow-navy text-white p-8 sm:p-12 md:p-16 flex flex-col justify-between relative overflow-hidden">
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-secondary/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* Logo Header */}
        <div className="flex items-center space-x-2.5 z-10">
          <Anchor className="w-8 h-8 font-bold" />
          <span className="font-heading font-extrabold text-xl tracking-wider">PORTSYNC</span>
        </div>

        {/* Product Pitch Statement */}
        <div className="space-y-6 max-w-md my-auto z-10 py-12 md:py-0">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
            Digital Yard Operations Portal.
          </h2>
          <p className="text-sm sm:text-base text-accent-light leading-relaxed font-medium">
            Access secure yard layouts, container registers, real-time location tracking, and stack details. Authorized logistics and operations personnel only.
          </p>
          <div className="flex space-x-3 items-center bg-white/10 p-3 rounded-lg border border-white/10">
            <Terminal className="w-5 h-5 text-accent-light shrink-0" />
            <p className="text-[11px] font-mono text-white/90">
              $ sync --status-port active --terminal-grid 1
            </p>
          </div>
        </div>

        {/* Slogan Footer */}
        <div className="z-10 text-xs text-accent-light/60 font-semibold uppercase tracking-wider">
          “Find Every Container. Move Smarter.”
        </div>
      </div>

      {/* Right side: Login Credentials Form */}
      <div className="md:w-1/2 bg-white flex items-center justify-center p-8 sm:p-12 md:p-16">
        <div className="max-w-md w-full space-y-8">
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-2xl text-text-primary">Welcome Back</h3>
            <p className="text-sm text-shadow-navy/80 font-medium">
              Enter your credential files to log in to the terminal control panel.
            </p>
          </div>

          {/* Form Action */}
          <form onSubmit={handleFormSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start text-xs font-semibold">
                <ShieldAlert className="w-4 h-4 mr-2.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Work Email
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="e.g. name@portsync.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-bg/50 border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
                />
                <Mail className="w-4 h-4 text-shadow-navy/40 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Employee ID Field */}
            <div className="space-y-1.5">
              <label htmlFor="employeeId" className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Employee ID
              </label>
              <div className="relative">
                <input
                  id="employeeId"
                  type="text"
                  required
                  placeholder="e.g. EMP-2026-042"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-bg/50 border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
                />
                <Lock className="w-4 h-4 text-shadow-navy/40 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                  System Password
                </label>
                <button
                  type="button"
                  onClick={() => alert("Credentials reset can be completed at the port's internal IT administrator booth.")}
                  className="text-xs font-semibold text-brand-primary hover:text-brand-secondary"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-bg/50 border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
                />
                <Lock className="w-4 h-4 text-shadow-navy/40 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Standard Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-secondary transition-colors duration-200 text-sm shadow-md shadow-brand-primary/10 flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Sign In"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-ambient-grey/50"></div>
              </div>
              <span className="relative px-3 bg-white text-xs text-shadow-navy/50 font-bold uppercase">
                Or Bypass Validation
              </span>
            </div>

            {/* Demo Login Button */}
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full py-3 bg-white border border-brand-primary text-brand-primary font-bold rounded-lg hover:bg-accent-light/10 transition-colors duration-200 text-sm flex items-center justify-center"
            >
              Demo Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
