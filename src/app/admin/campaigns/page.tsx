"use client";

import { useEffect } from "react";
import CampaignsTable from "@/components/campaigns/CampaignsTable";
import CampaignsPageHero from "@/components/campaigns/CampaignsPageHero";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function CampaignsPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("کمپین‌ها"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <CampaignsPageHero />
      <CampaignsTable />
    </div>
  );
}

