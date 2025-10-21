import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Signup(){
  const [mode, setMode] = useState("signup"); // "signup" | "login"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "signup" && !form.name)) {
      setError("Please fill in all required fields.");
      return;
    }
    console.log(`${mode.toUpperCase()} DATA:`, form);
    // Handle form submission here
  };

  return (
    <div className="page-wrap" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '400px', width: '100%' }}>
        <motion.div
          className="auth-card card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{ padding: '2rem', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
        >
          <div className="auth-head" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h2>
            <p style={{ margin: '0.5rem 0 0 0', color: '#64748b' }}>
              {mode === "signup" ? "Get started with your free account" : "Sign in to your account"}
            </p>
          </div>

          <form onSubmit={onSubmit} className="auth-form">
            {mode === "signup" && (
              <div className="field" style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                <input
                  name="name"
                  placeholder="your name"
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '1rem' }}
                />
              </div>
            )}

            <div className="field" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '1rem' }}
              />
            </div>

            <div className="field" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Password</label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={onChange}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '1rem' }}
              />
            </div>

            {error && <div className="auth-error" style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</div>}

            <button type="submit" className="btn" style={{ width: "100%", padding: '0.75rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: '500', cursor: 'pointer' }}>
              {mode === "signup" ? "Create account" : "Log in"}
            </button>
          </form>

          <div className="auth-switch" style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button className="link" onClick={() => setMode("login")} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>Log in</button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button className="link" onClick={() => setMode("signup")} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>Sign up</button>
              </>
            )}
          </div>

          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <Link to="/" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem' }}>
              ← Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


