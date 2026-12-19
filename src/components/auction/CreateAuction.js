import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { createAuction } from "../../services/auction";
import AuctionForm from "./AuctionForm";
import { useToast } from "../common/ui";

const CreateAuction = () => {
  const { token } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const submit = async (data) => {
    try {
      const res = await createAuction(data, token);
      if (res._id) { toast("Auction created!"); nav(`/auctions/${res._id}`); } else toast(res.message || "Failed to create auction", "err");
    } catch { toast("Failed to create auction", "err"); }
  };
  return <AuctionForm title="Create Auction" icon="🔨" onSubmit={submit} submitLabel="Launch Auction" />;
};
export default CreateAuction;
