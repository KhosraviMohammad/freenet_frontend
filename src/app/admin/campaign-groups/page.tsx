"use client";

import { useEffect } from "react";
import CampaignGroupsTable from "@/components/campaign-groups/CampaignGroupsTable";
import CampaignGroupsPageHero from "@/components/campaign-groups/CampaignGroupsPageHero";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function CampaignGroupsPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("گروه‌های کمپین"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <CampaignGroupsPageHero />
      <CampaignGroupsTable />
    </div>
  );
}

