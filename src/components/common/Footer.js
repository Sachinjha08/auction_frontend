import React from "react";
import { Link } from "react-router-dom";
import { GiGavel } from "react-icons/gi";

const Footer = () => (
  <footer className="footer">
    <div className="wrap foot">
      <div>
        <Link to="/" className="logo"><span className="logo-mark"><GiGavel /></span>Bid<b>Verse</b></Link>
        <p>Bid, win and sell in real time. Fair, fast and transparent auctions.</p>
      </div>
      <div><h4>Explore</h4><Link to="/auctions">All Auctions</Link><Link to="/auctions/create">Start Selling</Link><Link to="/dashboard">Dashboard</Link></div>
      <div><h4>Account</h4><Link to="/login">Login</Link><Link to="/register">Register</Link><Link to="/profile">Profile</Link></div>
    </div>
    <div className="copy">&copy; {new Date().getFullYear()} BidVerse. All rights reserved.</div>
  </footer>
);
export default Footer;
