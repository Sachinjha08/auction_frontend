import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import AuthShell from "./AuthShell";
import { Field, useToast } from "../common/ui";

const Register = () => {
  const { register } = useAuth();
  const [f, setF] = useState({ username: "", email: "", password: "", mobile: "", address: "", upiId: "", bankAccountNumber: "", ifscCode: "" });
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const toast = useToast();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await register(f.username, f.email, f.password, f.mobile, f.address, f.upiId, f.bankAccountNumber, f.ifscCode);
      if (res.message === "User registered successfully") { toast("Account created! Please login."); setTimeout(() => nav("/login"), 800); } else toast(res.message || "Registration failed", "err");
    } catch { toast("Server error. Try again.", "err"); }
    setBusy(false);
  };
  return (
    <AuthShell title="Create account" sub="It takes less than a minute.">
      <form onSubmit={submit}>
        <div className="two"><Field label="Username" required value={f.username} onChange={set("username")} /><Field label="Mobile" required value={f.mobile} onChange={set("mobile")} /></div>
        <Field label="Email" type="email" required value={f.email} onChange={set("email")} />
        <Field label="Password" type="password" required value={f.password} onChange={set("password")} />
        <Field label="Address" required value={f.address} onChange={set("address")} />
        <p className="muted small">Payout details (optional)</p>
        <Field label="UPI ID" value={f.upiId} onChange={set("upiId")} />
        <div className="two"><Field label="Bank account no." value={f.bankAccountNumber} onChange={set("bankAccountNumber")} /><Field label="IFSC code" value={f.ifscCode} onChange={set("ifscCode")} /></div>
        <button className="btn lg block" disabled={busy}>{busy ? "Creating..." : "Register"}</button>
      </form>
      <p className="muted center">Already a member? <Link to="/login">Login</Link></p>
    </AuthShell>
  );
};
export default Register;
