import React, { useState } from "react";
import "../styles/Auth.css";

export default function Auth({ onClose, onSuccess }) {
  const [mode, setMode] = useState("signup"); // 'signup' | 'signin'
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  function change(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    // demo: pretend login/signup success
    const user = { name: form.name || "User", email: form.email };
    if (onSuccess) onSuccess(user);
    if (onClose) onClose();
  }

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <button className="auth-close" onClick={onClose}>✖</button>

        <div className="auth-top">
          <img src="/images/logo.png" alt="EliteCars" className="auth-logo" />
          <h2>Welcome to EliteCars</h2>
          <p className="subtitle">Your gateway to luxury vehicles</p>

          <div className="segmented">
            <button className={mode==="signup"?"active":""} onClick={()=>setMode("signup")}>Sign up</button>
            <button className={mode==="signin"?"active":""} onClick={()=>setMode("signin")}>Sign in</button>
          </div>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && (
            <>
              <label>Full Name
                <input name="name" placeholder="Enter your full name" value={form.name} onChange={change} required />
              </label>
            </>
          )}

          <label>Email
            <input name="email" type="email" placeholder="Enter your email" value={form.email} onChange={change} required />
          </label>

          <label>Phone number
            <input name="phone" placeholder="Enter your phone number" value={form.phone} onChange={change} />
          </label>

          <label>Password
            <input name="password" type="password" placeholder="Create a password" value={form.password} onChange={change} required />
          </label>

          <label className="agree">
            <input type="checkbox" required /> I agree to the terms of service and privacy policy
          </label>

          <button className="create-btn" type="submit">{mode==="signup" ? "Create account" : "Sign in"}</button>
        </form>

        <div className="divider"><span>Or sign up with</span></div>

        <div className="social-row">
          <button className="social google">Google</button>
          <button className="social apple">Apple</button>
        </div>
      </div>
    </div>
  );
}
