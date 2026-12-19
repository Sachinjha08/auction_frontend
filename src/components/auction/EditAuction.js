import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { getAuctionById, updateAuction } from "../../services/auction";
import AuctionForm from "./AuctionForm";
import { Spinner, useToast } from "../common/ui";

const EditAuction = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const [auction, setAuction] = useState(null);

  useEffect(() => { getAuctionById(id).then(setAuction).catch(() => {}); }, [id]);

  const submit = async (data) => {
    try {
      const res = await updateAuction(id, data, token);
      if (res._id) { toast("Auction updated"); nav(`/auctions/${id}`); } else toast(res.message || "Update failed", "err");
    } catch { toast("Update failed", "err"); }
  };
  if (!auction) return <Spinner />;
  return <AuctionForm title="Edit Auction" icon="✏️" initial={auction} onSubmit={submit} submitLabel="Save Changes" />;
};
export default EditAuction;
