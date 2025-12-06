"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import { setHeaderTitle, clearHeader } from "@/store/actions";
import { Box, Typography, Paper, Grid } from "@mui/material";
import { Flag, Megaphone, TrendingUp, Users } from "lucide-react";

export default function ProviderDashboardPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setHeaderTitle("داشبورد"));
    
    return () => {
      dispatch(clearHeader());
    };
  }, [dispatch]);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
        خوش آمدید به پنل تامین‌کننده
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              bgcolor: "rgba(128, 0, 32, 0.05)",
              borderLeft: "4px solid #800020",
            }}
          >
            <Megaphone size={40} color="#800020" />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
              کمپین‌های فعال
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, color: "#800020" }}>
              0
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              bgcolor: "rgba(128, 0, 32, 0.05)",
              borderLeft: "4px solid #800020",
            }}
          >
            <Flag size={40} color="#800020" />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
              ماموریت‌های فعال
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, color: "#800020" }}>
              0
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              bgcolor: "rgba(128, 0, 32, 0.05)",
              borderLeft: "4px solid #800020",
            }}
          >
            <Users size={40} color="#800020" />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
              کاربران فعال
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, color: "#800020" }}>
              0
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              bgcolor: "rgba(128, 0, 32, 0.05)",
              borderLeft: "4px solid #800020",
            }}
          >
            <TrendingUp size={40} color="#800020" />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
              نرخ تعامل
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, color: "#800020" }}>
              0%
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ mt: 3, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
          راهنمای سریع
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          • از منوی سمت راست می‌توانید به بخش‌های مختلف دسترسی داشته باشید
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          • برای مدیریت کمپین‌ها به بخش &ldquo;کمپین‌ها&rdquo; مراجعه کنید
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          • برای مدیریت ماموریت‌ها به بخش &ldquo;ماموریت‌ها&rdquo; مراجعه کنید
        </Typography>
        <Typography variant="body1">
          • برای ویرایش اطلاعات شخصی به بخش &ldquo;پروفایل من&rdquo; مراجعه کنید
        </Typography>
      </Paper>
    </Box>
  );
}
