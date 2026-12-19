import React, { useState } from "react";
import { motion } from "framer-motion";
import { Page, Field } from "../common/ui";

const toInput = (d) => {
  if (!d) return "";
  const x = new Date(d), p = (n) => String(n).padStart(2, "0");
  return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}T${p(x.getHours())}:${p(x.getMinutes())}`;
};

// shared by CreateAuction & EditAuction
const AuctionForm = ({ title, icon, initial = {}, onSubmit, submitLabel }) => {
  const [f, setF] = useState({
    title: initial.title || "", description: initial.description || "", startingPrice: initial.startingPrice ?? "",
    endTime: toInput(initial.endTime), images: (initial.images || []).join(", "),
  });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const urls = f.images.split(",").map((x) => x.trim()).filter(Boolean);

  const go = async (e) => {
    e.preventDefault();
    setBusy(true);
    await onSubmit({ title: f.title, description: f.description, startingPrice: f.startingPrice, endTime: new Date(f.endTime).toISOString(), images: urls });
    setBusy(false);
  };

  return (
    <Page className="narrow">
      <motion.form className="panel form" onSubmit={go} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2>{icon} {title}</h2>
        <Field label="Title" required value={f.title} onChange={set("title")} placeholder="Vintage camera" />
        <Field label="Description" area required value={f.description} onChange={set("description")} placeholder="Describe the item..." />
        <div className="two">
          <Field label="Starting price ($)" type="number" min="0" required value={f.startingPrice} onChange={set("startingPrice")} />
          <Field label="End time" type="datetime-local" required value={f.endTime} onChange={set("endTime")} />
        </div>
        <Field label="Image URLs (comma separated)" value={f.images} onChange={set("images")} placeholder="https://..." />
        {urls.length > 0 && <div className="previews">{urls.slice(0, 4).map((u, i) => <img key={i} src={u} alt="" onError={(e) => { e.target.style.display = "none"; }} />)}</div>}
        <button className="btn lg block" disabled={busy}>{busy ? "Please wait..." : submitLabel}</button>
      </motion.form>
    </Page>
  );
};
export default AuctionForm;
