"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";
import ProfileInfo from "@/components/ProfileInfo";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import ChangeMobileForm from "@/components/ChangeMobileForm";
import DeleteAccountButton from "@/components/DeleteAccountButton";
import { Box, Paper, Typography } from "@mui/material";

export default function ProviderProfilePage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("پروفایل من"));
    
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
          اطلاعات کاربری
        </Typography>
        <ProfileInfo />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
          تغییر رمز عبور
        </Typography>
        <ChangePasswordForm />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
          تغییر شماره موبایل
        </Typography>
        <ChangeMobileForm />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold", color: "error.main" }}>
          حذف حساب کاربری
        </Typography>
        <DeleteAccountButton />
      </Paper>
    </Box>
  );
}
