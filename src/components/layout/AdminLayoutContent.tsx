"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Box, Container } from "@mui/material";
import AdminSidebar, { drawerWidth } from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

interface AdminLayoutContentProps {
  children: React.ReactNode;
}

export default function AdminLayoutContent({ children }: AdminLayoutContentProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#fef2f2" }}>
      <AdminSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          marginRight: { md: `${drawerWidth}px` },
          overflow: "hidden",
        }}
      >
        <AdminHeader onMenuClick={handleDrawerToggle} />
        <Box
          component="main"
          sx={{
            flex: 1,
            p: { xs: 1, sm: 2, md: 3, lg: 4 },
            overflowX: "hidden",
            overflowY: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

