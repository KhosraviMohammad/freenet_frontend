"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import { Menu, LogOut, ArrowLeftRight } from "lucide-react";
import { authService } from "@/services/auth";
import { userService } from "@/services/users";
import { toast } from "sonner";
import { useAppSelector } from "@/store/hooks";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const router = useRouter();
  const [isImpersonating, setIsImpersonating] = useState(false);
  const pageTitle = useAppSelector((state) => state.header.title);

  useEffect(() => {
    setIsImpersonating(authService.isImpersonating());
    
    const checkImpersonating = () => {
      setIsImpersonating(authService.isImpersonating());
    };
    
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'isImpersonating') {
        checkImpersonating();
      }
    };
    
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', checkImpersonating);
    const interval = setInterval(checkImpersonating, 1000);
    
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', checkImpersonating);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await userService.logout();
    } catch {
      // no-op
    } finally {
      authService.logout();
      router.replace("/login");
    }
  };

  const handleSwitchBackToAdmin = () => {
    try {
      authService.switchBackToAdmin();
      setIsImpersonating(false);
      toast.success('بازگشت به حساب ادمین موفقیت آمیز بود');
      router.push('/admin/dashboard');
    } catch (error) {
      console.error('Switch back error:', error);
      toast.error('خطا در بازگشت به حساب ادمین');
    }
  };

  return (
    <AppBar
      position="static"
      elevation={2}
      sx={{
        bgcolor: "white",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
        width: "100%",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 1, sm: 2 } }}>
        {/* Left side - Menu button and Page Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={onMenuClick}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#dc2626",
            }}
          >
            <Menu size={24} />
          </IconButton>

          {pageTitle && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "text.primary",
              }}
            >
              {pageTitle}
            </Typography>
          )}
        </Box>

        {/* Right side - Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {isImpersonating && (
            <IconButton
              onClick={handleSwitchBackToAdmin}
              sx={{
                color: "#dc2626",
                bgcolor: "rgba(220, 38, 38, 0.1)",
                "&:hover": {
                  bgcolor: "rgba(220, 38, 38, 0.2)",
                },
                display: { xs: "none", sm: "flex" },
              }}
              title="بازگشت به ادمین"
            >
              <ArrowLeftRight size={20} />
            </IconButton>
          )}
          <IconButton
            onClick={handleLogout}
            sx={{
              color: "#dc2626",
              "&:hover": {
                bgcolor: "rgba(220, 38, 38, 0.1)",
              },
            }}
            title="خروج"
          >
            <LogOut size={20} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

