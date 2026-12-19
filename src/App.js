import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import useAuth from "./hooks/useAuth";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import { Spinner, Page } from "./components/common/ui";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Profile from "./components/auth/Profile";
import AuctionList from "./components/auction/AuctionList";
import AuctionDetails from "./components/auction/AuctionDetails";
import CreateAuction from "./components/auction/CreateAuction";
import EditAuction from "./components/auction/EditAuction";
import DeleteAuction from "./components/auction/DeleteAuction";
import UserDashboard from "./components/dashboard/UserDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import SearchBar from "./components/search/SearchBar";
import FilterPanel from "./components/search/FilterPanel";
import Home from "./pages/Home";

// only logged-in users (and optionally admins) can open these pages
const Protected = ({ children, admin }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Page><div className="empty"><span>🚫</span><h3>Admins only</h3></div></Page>;
  return children;
};

const Auctions = () => {
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("");
  return (
    <Page>
      <h1 className="title">Browse <span className="grad">Auctions</span></h1>
      <div className="toolbar"><SearchBar onSearch={setSearch} /><FilterPanel onFilter={setStatus} /></div>
      <AuctionList search={search} status={status} />
    </Page>
  );
};

export default function App() {
  const loc = useLocation();
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, [loc.pathname]);
  return (
    <>
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <Routes location={loc}>
              <Route path="/" element={<Home />} />
              <Route path="/auctions" element={<Auctions />} />
              <Route path="/auctions/create" element={<Protected><CreateAuction /></Protected>} />
              <Route path="/auctions/:id" element={<AuctionDetails />} />
              <Route path="/auctions/:id/edit" element={<Protected><EditAuction /></Protected>} />
              <Route path="/auctions/:id/delete" element={<Protected><DeleteAuction /></Protected>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Protected><Profile /></Protected>} />
              <Route path="/dashboard" element={<Protected><UserDashboard /></Protected>} />
              <Route path="/admin" element={<Protected admin><AdminDashboard /></Protected>} />
              <Route path="*" element={<Page><div className="empty"><span>🧭</span><h3>Page not found</h3></div></Page>} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
