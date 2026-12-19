import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiZap } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import useSocket from "../../hooks/useSocket";
import { placeBid, getBidsForAuction } from "../../services/bid";
import { money, fmtDate, useToast, statusOf } from "../common/ui";

const BidComponent = ({ auction, setAuction }) => {
  const { user, token } = useAuth();
  const socket = useSocket();
  const toast = useToast();
  const [bids, setBids] = useState([]);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const live = statusOf(auction) === "active";
  const min = Number(auction.currentPrice ?? auction.startingPrice ?? 0) + 1;

  useEffect(() => {
    getBidsForAuction(auction._id).then((d) => setBids(Array.isArray(d) ? d : [])).catch(() => {});
  }, [auction._id]);

  useEffect(() => {
    if (!socket) return undefined;
    const onBid = (data) => {
      if (data.auctionId !== auction._id) return;
      setBids((prev) => [data.bid, ...prev.filter((b) => b._id !== data.bid._id)]);
      setAuction((prev) => ({ ...prev, currentPrice: data.bid.amount }));
    };
    socket.emit("joinAuction", auction._id);
    socket.on("bidUpdate", onBid);
    return () => {
      socket.emit("leaveAuction", auction._id);
      socket.off("bidUpdate", onBid);
    };
  }, [auction._id, socket, setAuction]);

  const submit = async (e, val) => {
    e?.preventDefault();
    if (!user) return toast("Please login to place a bid", "err");
    const value = Number(val ?? amount);
    setBusy(true);
    try {
      const res = await placeBid(auction._id, value, token);
      if (res._id) {
        setAmount("");
        toast(`Bid of ${money(value)} placed!`);
        setAuction((prev) => ({ ...prev, currentPrice: value }));
        setBids((prev) => (prev.some((b) => b._id === res._id) ? prev : [{ ...res, bidder: res.bidder?.username ? res.bidder : { username: user.username } }, ...prev]));
      } else toast(res.message || "Bid failed", "err");
    } catch { toast("Bid failed", "err"); }
    setBusy(false);
  };

  return (
    <div className="panel bids">
      <h3><FiZap /> Live Bidding</h3>
      {live ? (
        <>
          <form className="bid-form" onSubmit={submit}>
            <input type="number" min={min} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={`Min ${money(min)}`} required />
            <button className="btn" disabled={busy}>{busy ? "..." : "Place Bid"}</button>
          </form>
          <div className="quick">{[10, 50, 100].map((n) => <button key={n} type="button" onClick={() => submit(null, min - 1 + n)}>+{n}</button>)}</div>
          {!user && <p className="muted small"><Link to="/login">Login</Link> to start bidding.</p>}
        </>
      ) : <p className="muted">Bidding is closed for this auction.</p>}
      <div className="bid-list">
        <AnimatePresence initial={false}>
          {bids.map((b, i) => (
            <motion.div key={b._id || i} layout className={`bid ${i === 0 ? "top" : ""}`} initial={{ opacity: 0, x: -30, backgroundColor: "rgba(251,191,36,.35)" }} animate={{ opacity: 1, x: 0, backgroundColor: "rgba(255,255,255,0)" }} transition={{ duration: 0.8 }}>
              <span className="avatar sm">{(b.bidder?.username || "U")[0].toUpperCase()}</span>
              <div className="grow"><b>{b.bidder?.username || "User"}</b><small className="muted">{fmtDate(b.createdAt || b.timestamp)}</small></div>
              <b className="amt">{money(b.amount)}</b>
            </motion.div>
          ))}
        </AnimatePresence>
        {!bids.length && <p className="muted center">No bids yet — be the first!</p>}
      </div>
    </div>
  );
};
export default BidComponent;
