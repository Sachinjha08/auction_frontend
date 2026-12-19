import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiEdit2 } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import { api } from "../../services/api";
import { Page, Field, Spinner, useToast } from "../common/ui";

const FIELDS = [["username", "Username"], ["email", "Email"], ["mobile", "Mobile"], ["address", "Address"], ["upiId", "UPI ID"], ["bankAccountNumber", "Bank account no."], ["ifscCode", "IFSC code"]];

const Profile = () => {
  const { user, setUser, token } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(() => Object.fromEntries(FIELDS.map(([k]) => [k, user?.[k] || ""])));
  if (!user) return <Spinner />;

  const startEdit = () => { setForm(Object.fromEntries(FIELDS.map(([k]) => [k, user[k] || ""]))); setEditing(true); };
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/users/profile", { token, method: "PUT", body: { ...form, profile: { avatar: user.profile?.avatar || "", bio: user.profile?.bio || "" } } });
      setUser({ ...user, ...form });
      toast("Profile updated");
      setEditing(false);
    } catch (err) { toast(err.message, "err"); }
    setBusy(false);
  };

  return (
    <Page className="narrow">
      <motion.div className="panel profile" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="p-head"><span className="avatar xl">{user.username?.[0]?.toUpperCase()}</span><div><h2>{user.username}</h2><span className="badge active">{user.role || "user"}</span></div></div>
        {!editing ? (
          <>
            <div className="kv">{FIELDS.map(([k, l]) => <div key={k}><small className="muted">{l}</small><b>{user[k] || "-"}</b></div>)}</div>
            <button className="btn" onClick={startEdit}><FiEdit2 /> Edit profile</button>
          </>
        ) : (
          <form onSubmit={save}>
            {FIELDS.map(([k, l]) => <Field key={k} label={l} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />)}
            <div className="row g"><button className="btn" disabled={busy}>{busy ? "Saving..." : "Save"}</button><button type="button" className="btn ghost" onClick={() => setEditing(false)}>Cancel</button></div>
          </form>
        )}
      </motion.div>
    </Page>
  );
};
export default Profile;
