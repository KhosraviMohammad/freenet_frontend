"use client";

import { useEffect } from "react";
import PointTypesTable from "@/components/point-types/PointTypesTable";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function PointTypesPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("نوع امتیاز"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <PointTypesTable />
    </div>
  );
}

