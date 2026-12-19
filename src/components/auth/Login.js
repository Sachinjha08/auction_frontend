import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import AuthShell from "./AuthShell";
import { Field, useToast } from "../common/ui";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (await login(email, password)) { toast("Welcome back!"); nav("/"); } else toast("Invalid credentials", "err");
    } catch { toast("Server error. Try again.", "err"); }
    setBusy(false);
  };
  return (
    <AuthShell title="Welcome back" sub="Login to continue bidding.">
      <form onSubmit={submit}>
        <Field label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
        <Field label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        <button className="btn lg block" disabled={busy}>{busy ? "Signing in..." : "Login"}</button>
      </form>
      <p className="muted center">New here? <Link to="/register">Create an account</Link></p>
    </AuthShell>
  );
};
export default Login;
