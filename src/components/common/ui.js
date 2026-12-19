import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheckCircle, FiAlertCircle, FiX } from "react-icons/fi";

export const money = (n) => "$" + Number(n || 0).toLocaleString("en-US");
export const fmtDate = (d) => (d ? new Date(d).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "-");
export const statusOf = (a) => {
  if (a.status === "cancelled") return "cancelled";
  if (["ended", "sold"].includes(a.status)) return "ended";
  const endTime = new Date(a.endTime).getTime();
  return ["active", "ongoing"].includes(a.status) && Number.isFinite(endTime) && endTime > Date.now()
    ? "active"
    : "ended";
};

export const Reveal = ({ children, d = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.55, delay: d }}>
    {children}
  </motion.div>
);

export const Page = ({ children, className = "" }) => (
  <motion.div className={`wrap page ${className}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
    {children}
  </motion.div>
);

export const Img = ({ src, alt = "", className = "" }) => {
  const [bad, setBad] = useState(false);
  return bad || !src ? <div className={`img-fb ${className}`}>🔨</div> : <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
};

export const Badge = ({ s }) => <span className={`badge ${s}`}>{s === "active" && <i className="dot" />}{s === "active" ? "LIVE" : s.toUpperCase()}</span>;

export function useCountdown(end) {
  const [ms, setMs] = useState(() => new Date(end) - Date.now());
  useEffect(() => {
    const id = setInterval(() => setMs(new Date(end) - Date.now()), 1000);
    return () => clearInterval(id);
  }, [end]);
  return ms;
}
export const Countdown = ({ end, big }) => {
  const ms = useCountdown(end);
  if (ms <= 0) return <span className="cd ended">Auction ended</span>;
  const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const parts = [...(d ? [[d, "d"]] : []), [h, "h"], [m, "m"], [sec, "s"]];
  return (
    <span className={`cd ${big ? "big" : ""} ${ms < 3600e3 ? "hot" : ""}`}>
      {parts.map(([v, l]) => <b key={l}>{String(v).padStart(2, "0")}<small>{l}</small></b>)}
    </span>
  );
};

export const Modal = ({ open, onClose, title, children }) => (
  <AnimatePresence>
    {open && (
      <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div className="modal" initial={{ y: 40, scale: 0.94, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 30, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-h"><h3>{title}</h3><button className="icon-btn" aria-label="Close" onClick={onClose}><FiX /></button></div>
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const Field = ({ label, area, ...p }) => (
  <label className="field"><span>{label}</span>{area ? <textarea rows="4" {...p} /> : <input {...p} />}</label>
);

export const Spinner = () => <div className="spinner-wrap"><div className="spinner" /></div>;
export const Empty = ({ icon = "🔍", title, children }) => <div className="empty"><span>{icon}</span><h3>{title}</h3>{children}</div>;

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }) {
  const [list, setList] = useState([]);
  const toast = useCallback((msg, type = "ok") => {
    const id = Math.random();
    setList((l) => [...l, { id, msg, type }]);
    setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 3000);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="toasts">
        <AnimatePresence>
          {list.map((t) => (
            <motion.div key={t.id} layout className={`toast ${t.type}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}>
              {t.type === "ok" ? <FiCheckCircle /> : <FiAlertCircle />} {t.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}
