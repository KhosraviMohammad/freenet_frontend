"use client";

import { useEffect } from "react";
import PointsPageHero from "@/components/points/PointsPageHero";
import PointsTable from "@/components/points/PointsTable";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function PointsPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("امتیازات"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <PointsPageHero />
      <PointsTable />
    </div>
  );
}

