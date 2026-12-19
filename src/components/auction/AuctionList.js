import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { getAuctions } from "../../services/auction";
import AuctionItem from "./AuctionItem";
import { Spinner, Empty } from "../common/ui";

const AuctionList = ({ search = "", status = "" }) => {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(false);

  useEffect(() => {
    let query = "?";
    if (search) query += `search=${encodeURIComponent(search)}&`;
    if (status) query += `status=${encodeURIComponent(status)}&`;
    if (query === "?") query = "";
    setLoading(true);
    getAuctions(query)
      .then((d) => { setAuctions(Array.isArray(d) ? d : []); setErr(false); })
      .catch(() => setErr(true))
      .finally(() => setLoading(false));
  }, [search, status]);

  if (loading) return <Spinner />;
  if (err) return <Empty icon="📡" title="Server se connect nahi ho paya">Backend (port 5000) chalu karke refresh karein.</Empty>;
  if (!auctions.length) return <Empty title="No auctions found">Try a different search or filter.</Empty>;
  return (
    <div className="grid">
      <AnimatePresence>{auctions.map((a, i) => <AuctionItem key={a._id} auction={a} i={i} />)}</AnimatePresence>
    </div>
  );
};
export default AuctionList;
