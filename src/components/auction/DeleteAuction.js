import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import { deleteAuction } from "../../services/auction";
import { Modal, useToast } from "../common/ui";

const DeleteAuction = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const [open, setOpen] = useState(false);

  const del = async () => {
    try {
      await deleteAuction(id, token);
      toast("Auction deleted");
      nav("/auctions");
    } catch { toast("Delete failed", "err"); }
    setOpen(false);
  };
  return (
    <>
      <button className="btn danger" onClick={() => setOpen(true)}><FiTrash2 /> Delete</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Delete auction?">
        <p className="muted">This action cannot be undone. All bids on this auction will be lost.</p>
        <div className="row g end"><button className="btn ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn danger" onClick={del}>Yes, delete</button></div>
      </Modal>
    </>
  );
};
export default DeleteAuction;
