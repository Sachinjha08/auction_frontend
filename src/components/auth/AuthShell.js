import React from "react";
import { motion } from "framer-motion";
import { GiGavel } from "react-icons/gi";

const AuthShell = ({ title, sub, children }) => (
  <div className="wrap auth">
    <motion.div className="auth-art" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
      <div className="orb o1" /><div className="orb o2" />
      <GiGavel className="big-hammer" />
      <h2>Bid. Win. <span className="grad">Repeat.</span></h2>
      <p>Join thousands of buyers and sellers in real-time auctions.</p>
    </motion.div>
    <motion.div className="panel form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      <h2>{title}</h2><p className="muted">{sub}</p>
      {children}
    </motion.div>
  </div>
);
export default AuthShell;
