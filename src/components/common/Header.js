import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { GiGavel } from "react-icons/gi";
import { FiMenu, FiX, FiLogOut, FiPlus, FiGrid, FiUser, FiShield } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";

const Header = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const nav = useNavigate();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  const links = [
    { to: "/auctions", t: "Auctions" },
    ...(user ? [{ to: "/auctions/create", t: "Create", i: <FiPlus /> }, { to: "/dashboard", t: "Dashboard", i: <FiGrid /> }, { to: "/profile", t: "Profile", i: <FiUser /> }] : []),
    ...(user?.role === "admin" ? [{ to: "/admin", t: "Admin", i: <FiShield /> }] : []),
  ];
  const out = () => { logout(); nav("/"); };

  const authButtons = user ? (
    <button className="btn ghost sm" onClick={out}><FiLogOut /> Logout</button>
  ) : (
    <><Link className="btn ghost sm" to="/login">Login</Link><Link className="btn sm" to="/register">Sign up</Link></>
  );

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-in">
        <Link to="/" className="logo"><span className="logo-mark"><GiGavel /></span>Bid<b>Verse</b></Link>
        <nav className="links d-only">
          {links.map((l) => <NavLink key={l.to} to={l.to} end>{l.t}</NavLink>)}
        </nav>
        <div className="nav-right d-only">
          {user && <span className="avatar" title={user.username}>{user.username?.[0]?.toUpperCase()}</span>}
          {authButtons}
        </div>
        <button className="icon-btn burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {links.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <NavLink to={l.to} end>{l.i} {l.t}</NavLink>
              </motion.div>
            ))}
            <div className="drawer-auth">{authButtons}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Header;
