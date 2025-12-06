"use client";

import { useEffect } from "react";
import RewardCategoriesTable from "@/components/reward-categories/RewardCategoriesTable";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";

export default function RewardCategoryPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("دسته‌بندی جوایز"));
    
    // Cleanup: clear title when component unmounts
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <div>
      <RewardCategoriesTable />
    </div>
  );
}
