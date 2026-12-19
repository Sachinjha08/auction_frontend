import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiTrash2, FiList, FiUsers, FiPackage } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import { api } from "../../services/api";
import { Page, Modal, Spinner, money, fmtDate, useToast } from "../common/ui";

const AdminDashboard = () => {
  const { token } = useAuth();
  const toast = useToast();
  const [users, setUsers] = useState(null);
  const [auctions, setAuctions] = useState([]);
  const [del, setDel] = useState(null);
  const [txUser, setTxUser] = useState(null);
  const [tx, setTx] = useState([]);

  useEffect(() => {
    api("/users", { token }).then((d) => setUsers(Array.isArray(d) ? d : [])).catch((e) => { setUsers([]); toast(e.message, "err"); });
    api("/auctions").then((d) => setAuctions(Array.isArray(d) ? d : [])).catch(() => {});
  }, [token, toast]);

  const viewTx = async (u) => {
    setTxUser(u); setTx([]);
    try { const d = await api(`/users/${u._id}/wallet/transactions`, { token }); setTx(d.transactions || []); } catch (e) { toast(e.message, "err"); }
  };
  const remove = async () => {
    try { await api(`/users/${del}`, { token, method: "DELETE" }); setUsers(users.filter((u) => u._id !== del)); toast("User deleted"); } catch { toast("Failed to delete user", "err"); }
    setDel(null);
  };

  if (!users) return <Spinner />;
  return (
    <Page>
      <h1 className="title">Admin <span className="grad">Panel</span></h1>
      <div className="stats3">
        <div className="stat-card"><FiUsers /><div><small className="muted">Users</small><b>{users.length}</b></div></div>
        <div className="stat-card"><FiPackage /><div><small className="muted">Auctions</small><b>{auctions.length}</b></div></div>
      </div>
      <div className="panel">
        <h3>Users</h3>
        <div className="table-wrap"><table><thead><tr><th>Username</th><th>Email</th><th>Role</th><th>Wallet</th><th /></tr></thead>
          <tbody>{users.map((u) => (
            <tr key={u._id}><td>{u.username}</td><td>{u.email}</td><td><span className="badge active">{u.role}</span></td><td>{money(u.wallet?.balance)}</td>
              <td className="acts"><button className="icon-btn" aria-label="Transactions" onClick={() => viewTx(u)}><FiList /></button><button className="icon-btn danger" aria-label="Delete" onClick={() => setDel(u._id)}><FiTrash2 /></button></td></tr>
          ))}</tbody></table></div>
      </div>
      <div className="panel">
        <h3>All auctions</h3>
        <div className="scroll tall">{auctions.map((a) => <Link className="line" key={a._id} to={`/auctions/${a._id}`}><div className="grow"><b>{a.title}</b></div><b className="price">{money(a.currentPrice)}</b></Link>)}</div>
      </div>
      <Modal open={!!del} onClose={() => setDel(null)} title="Delete user?">
        <p className="muted">Are you sure you want to delete this user?</p>
        <div className="row g end"><button className="btn ghost" onClick={() => setDel(null)}>Cancel</button><button className="btn danger" onClick={remove}>Delete</button></div>
      </Modal>
      <Modal open={!!txUser} onClose={() => setTxUser(null)} title={`${txUser?.username || ""} — transactions`}>
        <div className="scroll">{tx.length ? tx.map((t, i) => <div className="line" key={i}><div className="grow"><b className="cap">{t.type}</b><small className="muted">{t.description} · {fmtDate(t.date)}</small></div><b>{money(t.amount)}</b></div>) : <p className="muted">No transactions yet.</p>}</div>
      </Modal>
    </Page>
  );
};
export default AdminDashboard;
