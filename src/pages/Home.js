import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GiGavel } from "react-icons/gi";
import { FiArrowRight, FiSearch, FiZap, FiAward, FiShield, FiTrendingUp } from "react-icons/fi";
import { api } from "../services/api";
import AuctionItem from "../components/auction/AuctionItem";
import { Reveal, Empty, money, fmtDate } from "../components/common/ui";

const STEPS = [[FiSearch, "Find", "Browse live auctions and discover unique items."], [FiZap, "Bid", "Place bids in real time and watch prices update instantly."], [FiAward, "Win", "Be the highest bidder when the clock hits zero."], [FiShield, "Pay securely", "Wallet-based payments keep every deal safe."]];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    api("/auctions").then((d) => setFeatured(Array.isArray(d) ? d.slice(0, 3) : [])).catch(() => {});
    api("/auctions/winners").then((d) => setWinners(Array.isArray(d) ? d.slice(0, 6) : [])).catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <div className="orb o1" /><div className="orb o2" /><div className="orb o3" />
        <div className="wrap hero-in">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="pill"><i className="dot" /> Real-time bidding is live</span>
            <h1>Bid. Win.<br /><span className="grad">Own the moment.</span></h1>
            <p>The fastest way to buy and sell unique items. Join live auctions, outbid in real time and grab incredible deals.</p>
            <div className="row g"><Link to="/auctions" className="btn lg">Explore Auctions <FiArrowRight /></Link><Link to="/auctions/create" className="btn lg ghost">Start Selling</Link></div>
            <div className="hero-stats">{[["10K+", "Bidders"], ["2.5K", "Live items"], ["$1.2M", "Sold"]].map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}</div>
          </motion.div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="ring r1" /><div className="ring r2" />
            <GiGavel className="hammer" />
            <span className="chip c1"><FiTrendingUp /> +$250 new bid</span>
            <span className="chip c2">🔥 12 bidders watching</span>
            <span className="chip c3"><i className="dot" /> Ending soon</span>
          </motion.div>
        </div>
      </section>

      <section className="wrap sec">
        <Reveal className="head"><span className="eyebrow">Hot right now</span><h2>Featured Auctions</h2></Reveal>
        {featured.length ? <div className="grid">{featured.map((a, i) => <AuctionItem key={a._id} auction={a} i={i} />)}</div> : <Empty icon="🏷️" title="No featured auctions yet" />}
        <Reveal className="center"><Link to="/auctions" className="btn ghost lg">View all auctions <FiArrowRight /></Link></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="head"><span className="eyebrow">Simple &amp; fast</span><h2>How it works</h2></Reveal>
        <div className="steps">{STEPS.map(([I, t, d], i) => (
          <Reveal key={t} d={i * 0.1} className="step"><span className="num">{i + 1}</span><I /><h3>{t}</h3><p className="muted">{d}</p></Reveal>
        ))}</div>
      </section>

      <section className="wrap sec">
        <Reveal className="head"><span className="eyebrow">Hall of fame</span><h2>Recent Winners</h2></Reveal>
        {winners.length ? <div className="grid">{winners.map((w, i) => (
          <Reveal key={w.auctionId} d={(i % 3) * 0.08} className="winner">
            <span className="trophy">🏆</span><div className="grow"><b>{w.auctionTitle}</b><small className="muted">Won by {w.winner?.username || "—"} · {fmtDate(w.endTime)}</small></div><b className="price">{money(w.finalPrice)}</b>
          </Reveal>))}</div> : <Empty icon="🏆" title="No winners yet" />}
      </section>

      <section className="wrap sec"><Reveal className="cta"><h2>Have something to sell?</h2><p>List your item in minutes and let the bids roll in.</p><Link to="/auctions/create" className="btn light lg">Create an auction</Link></Reveal></section>
    </>
  );
};
export default Home;
