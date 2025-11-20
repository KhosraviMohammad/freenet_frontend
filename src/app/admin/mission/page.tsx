"use client";

import { useEffect } from "react";
import MissionsTable from "@/components/missions/MissionsTable";
import MissionsPageHero from "@/components/missions/MissionsPageHero";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function MissionPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("ماموریت‌ها"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <MissionsPageHero />
      <MissionsTable />
    </div>
  );
}


