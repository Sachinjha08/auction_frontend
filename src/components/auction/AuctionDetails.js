import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiEdit2, FiClock, FiUser, FiTag } from "react-icons/fi";
import { getAuctionById } from "../../services/auction";
import BidComponent from "./BidComponent";
import DeleteAuction from "./DeleteAuction";
import useAuth from "../../hooks/useAuth";
import { Page, Img, Badge, Countdown, Spinner, Empty, money, fmtDate, statusOf } from "../common/ui";

const AuctionDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setLoading(true);
    getAuctionById(id).then((d) => setAuction(d && d._id ? d : null)).catch(() => setAuction(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!auction) return <Page><Empty icon="🕳️" title="Auction not found"><Link className="btn" to="/auctions">Browse auctions</Link></Empty></Page>;

  const imgs = (auction.images || []).filter(Boolean);
  const mine = user && auction.seller && [user._id, user.id].includes(auction.seller._id || auction.seller);
  const s = statusOf(auction);
  const price = auction.currentPrice ?? auction.startingPrice;

  return (
    <Page>
      <div className="detail">
        <div>
          <motion.div className="hero-img" key={active} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Img src={imgs[active]} alt={auction.title} /><Badge s={s} />
          </motion.div>
          {imgs.length > 1 && <div className="thumbs">{imgs.map((im, i) => <button key={i} className={i === active ? "on" : ""} onClick={() => setActive(i)}><Img src={im} /></button>)}</div>}
        </div>
        <div className="info">
          <h1>{auction.title}</h1>
          <p className="muted">{auction.description}</p>
          <div className="stat-row">
            <div className="stat"><small><FiTag /> Current bid</small>
              <motion.b key={price} className="price big" initial={{ scale: 1.25, color: "#fbbf24" }} animate={{ scale: 1, color: "#fff" }}>{money(price)}</motion.b></div>
            <div className="stat"><small><FiClock /> Time left</small><Countdown end={auction.endTime} big /></div>
          </div>
          <div className="meta">
            <span><FiTag /> Starting price: <b>{money(auction.startingPrice)}</b></span>
            <span><FiClock /> Ends: <b>{fmtDate(auction.endTime)}</b></span>
            {auction.seller?.username && <span><FiUser /> Seller: <b>{auction.seller.username}</b></span>}
          </div>
          {mine && <div className="row g"><Link className="btn ghost" to={`/auctions/${auction._id}/edit`}><FiEdit2 /> Edit</Link><DeleteAuction /></div>}
          <BidComponent auction={auction} setAuction={setAuction} />
        </div>
      </div>
    </Page>
  );
};
export default AuctionDetails;
