import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiClock, FiArrowRight } from "react-icons/fi";
import { Img, Badge, Countdown, money, statusOf } from "../common/ui";

const AuctionItem = ({ auction: a, i = 0 }) => {
  const s = statusOf(a);
  return (
    <motion.article className="card" layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ y: -8 }}>
      <Link to={`/auctions/${a._id}`} className="card-img">
        <Img src={a.images?.[0]} alt={a.title} />
        <Badge s={s} />
      </Link>
      <div className="card-b">
        <h3>{a.title}</h3>
        <p className="muted clamp">{a.description}</p>
        <div className="row">
          <div><small className="muted">Current bid</small><div className="price">{money(a.currentPrice ?? a.startingPrice)}</div></div>
          {s === "active" ? <div className="right"><small className="muted"><FiClock /> Ends in</small><Countdown end={a.endTime} /></div> : <div className="right muted">Closed</div>}
        </div>
        <Link to={`/auctions/${a._id}`} className="btn block">{s === "active" ? "Place a bid" : "View details"} <FiArrowRight /></Link>
      </div>
    </motion.article>
  );
};
export default AuctionItem;
