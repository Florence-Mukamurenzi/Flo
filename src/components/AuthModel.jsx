import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("signup"); // "signup" | "login"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  // Global opener: window.openAuth('signup'|'login')
  useEffect(() => {
    window.openAuth = (m = "signup") => {
      setMode(m);
      setOpen(true);
    };
    const onEvt = (e) => {
      const m = e?.detail?.mode || "signup";
      setMode(m);
      setOpen(true);
    };
    window.addEventListener("auth:open", onEvt);
    return () => window.removeEventListener("auth:open", onEvt);
  }, []);

  const close = () => {
    setOpen(false);
    setTimeout(() => { setForm({ name: "", email: "", password: "" }); setError(""); }, 250);
  };

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "signup" && !form.name)) {
      setError("Please fill in all required fields.");
      return;
    }
    console.log(`${mode.toUpperCase()} DATA:`, form);
    close();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="backdrop"
            aria-label="Close auth"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="auth-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="auth-card card">
              <div className="auth-head">
                <h3>{mode === "signup" ? "Create your account" : "Welcome back"}</h3>
                <button className="close" onClick={close} aria-label="Close">✕</button>
              </div>

              <form onSubmit={onSubmit} className="auth-form">
                {mode === "signup" && (
                  <div className="field">
                    <label>Name</label>
                    <input
                      name="name"
                     
                      value={form.name}
                      onChange={onChange}
                      autoComplete="name"
                    />
                  </div>
                )}

                <div className="field">
                  <label>Email</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    autoComplete="email"
                  />
                </div>

                <div className="field">
                  <label>Password</label>
                  <input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={onChange}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  />
                </div>

                {error && <div className="auth-error">{error}</div>}

                <button type="submit" className="btn" style={{ width: "100%" }}>
                  {mode === "signup" ? "Create account" : "Log in"}
                </button>
              </form>

              <div className="auth-switch">
                {mode === "signup" ? (
                  <>
                    Already have an account?{" "}
                    <button className="link" onClick={() => setMode("login")}>Log in</button>
                  </>
                ) : (
                  <>
                    Don’t have an account?{" "}
                    <button className="link" onClick={() => setMode("signup")}>Sign up</button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
