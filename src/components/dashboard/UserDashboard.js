import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCreditCard, FiPackage, FiTrendingUp, FiPlus, FiMinus } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import { api } from "../../services/api";
import { Page, Spinner, Empty, money, fmtDate, useToast } from "../common/ui";

const UserDashboard = () => {
  const { token } = useAuth();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [wallet, setWallet] = useState({ balance: 0 });
  const [tx, setTx] = useState([]);
  const [add, setAdd] = useState("");
  const [wd, setWd] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(() => {
    api("/users/wallet", { token }).then(setWallet).catch(() => {});
    api("/users/wallet/transactions", { token }).then((d) => setTx(d.transactions || [])).catch(() => {});
  }, [token]);

  useEffect(() => {
    api("/users/dashboard", { token }).then(setData).catch(() => setData({ auctions: [], bids: [] }));
    refresh();
  }, [token, refresh]);

  const run = (path, val, reset, ok) => async (e) => {
    e.preventDefault();
    const amount = Number(val);
    if (!amount || amount <= 0) return;
    if (path.includes("withdraw") && amount > wallet.balance) return toast("Insufficient wallet balance", "err");
    setBusy(true);
    try { await api(path, { token, method: "POST", body: { amount } }); reset(""); toast(ok); refresh(); } catch (err) { toast(err.message, "err"); }
    setBusy(false);
  };

  if (!data) return <Spinner />;
  const stats = [[FiCreditCard, "Wallet balance", money(wallet.balance)], [FiPackage, "My auctions", (data.auctions || []).length], [FiTrendingUp, "My bids", (data.bids || []).length]];

  return (
    <Page>
      <h1 className="title">My <span className="grad">Dashboard</span></h1>
      <div className="stats3">{stats.map(([I, l, v], i) => (
        <motion.div key={l} className="stat-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}><I /><div><small className="muted">{l}</small><b>{v}</b></div></motion.div>
      ))}</div>
      <div className="two-col">
        <div className="panel">
          <h3>Wallet</h3>
          <form className="bid-form" onSubmit={run("/users/wallet/add", add, setAdd, "Funds added")}><input type="number" min="1" placeholder="Amount to add" value={add} onChange={(e) => setAdd(e.target.value)} /><button className="btn" disabled={busy || !add}><FiPlus /> Add</button></form>
          <form className="bid-form" onSubmit={run("/users/wallet/withdraw", wd, setWd, "Withdrawal requested")}><input type="number" min="1" placeholder="Amount to withdraw" value={wd} onChange={(e) => setWd(e.target.value)} /><button className="btn ghost" disabled={busy || !wd}><FiMinus /> Withdraw</button></form>
          <h4>Transactions</h4>
          <div className="scroll">{tx.length ? tx.map((t, i) => (
            <div className="line" key={i}><div className="grow"><b className="cap">{t.type}</b><small className="muted">{t.description} · {fmtDate(t.date)}</small></div><b className={t.type === "credit" || t.type === "deposit" ? "pos" : "neg"}>{money(t.amount)}</b></div>
          )) : <p className="muted">No transactions yet.</p>}</div>
        </div>
        <div className="panel">
          <h3>My auctions</h3>
          <div className="scroll">{(data.auctions || []).length ? data.auctions.map((a) => <Link className="line" key={a._id} to={`/auctions/${a._id}`}><div className="grow"><b>{a.title}</b></div><b className="price">{money(a.currentPrice)}</b></Link>) : <Empty icon="📦" title="No auctions yet"><Link className="btn sm" to="/auctions/create">Create one</Link></Empty>}</div>
          <h3>My bids</h3>
          <div className="scroll">{(data.bids || []).length ? data.bids.map((b) => <div className="line" key={b._id}><div className="grow"><b>{b.auction?.title || "Auction"}</b></div><b className="price">{money(b.amount)}</b></div>) : <p className="muted">You haven't placed any bids.</p>}</div>
        </div>
      </div>
    </Page>
  );
};
export default UserDashboard;
