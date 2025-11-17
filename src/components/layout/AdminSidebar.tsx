"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  LayoutDashboard,
  Users,
  LogOut,
  Calculator,
  Scale,
  ClipboardList,
  Image,
  Flag,
  Bell,
  Coins,
  Activity,
  BarChart3,
  Gift,
  Wallet,
  Shield,
  UserCircle,
  ArrowLeftRight,
  Key,
  Building,
} from "lucide-react";
import { authService } from "@/services/auth";
import { userService } from "@/services/users";
import { usePermissions } from "@/hooks/usePermissions";
import { PERMISSIONS } from "@/constants/permissions";
import { toast } from "sonner";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const drawerWidth = 256;

export default function AdminSidebar({ mobileOpen, onMobileClose }: AdminSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [isImpersonating, setIsImpersonating] = useState(false);
  const { hasPermission, permissions } = usePermissions();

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
      if (isMobile) {
        onMobileClose();
      }
    } catch (error) {
      console.error('Switch back error:', error);
      toast.error('خطا در بازگشت به حساب ادمین');
    }
  };

  const handleFormBuilderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const tokens = authService.getStoredTokens();
    const token = tokens?.access_token;
    if (!token) {
      toast.error('لطفا ابتدا وارد سیستم شوید');
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, '_blank');
    if (isMobile) {
      onMobileClose();
    }
  };

  const handleLinkClick = () => {
    if (isMobile) {
      onMobileClose();
    }
  };

  const menuItems = [
    {
      title: "داشبورد",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
      alwaysVisible: true,
    },
    {
      title: "پروفایل من",
      icon: UserCircle,
      path: "/admin/profile",
      alwaysVisible: true,
    },
  ];

  const serviceItems = [
    {
      title: "کاربران",
      icon: Users,
      path: "/admin/users",
      permission: PERMISSIONS.USER_MANAGEMENT.VIEW_ALL_USERS,
    },
    {
      title: "نقش‌ها",
      icon: Shield,
      path: "/admin/roles",
      permission: PERMISSIONS.ROLE_MANAGEMENT.GET_ROLE_LIST,
    },
    {
      title: "دسترسی‌ها",
      icon: Key,
      path: "/admin/permissions",
      permission: PERMISSIONS.PERMISSION_MANAGEMENT.GET_PERMISSION_LIST,
    },
    {
      title: "گروه‌ها",
      icon: Users,
      path: "/admin/groups",
      permission: PERMISSIONS.GROUP_MANAGEMENT.VIEW_GROUPS,
    },
    {
      title: "تامین کنندگان",
      icon: Building,
      path: "/admin/providers",
      permission: PERMISSIONS.PROVIDER_MANAGEMENT.VIEW_PROVIDERS,
    },
    {
      title: "حسابداری",
      icon: Calculator,
      path: "/admin/accounting",
      showIfHasAnyPermission: true,
    },
    {
      title: "تراز",
      icon: Scale,
      path: "/admin/balance",
      showIfHasAnyPermission: true,
    },
    {
      title: "سازنده فرم",
      icon: ClipboardList,
      path: "/admin/form-builder",
      isButton: true,
      onClick: handleFormBuilderClick,
      showIfHasAnyPermission: true,
    },
    {
      title: "رسانه",
      icon: Image,
      path: "/admin/media",
      showIfHasAnyPermission: true,
    },
    {
      title: "ماموریت",
      icon: Flag,
      path: "/admin/mission",
      permission: PERMISSIONS.MISSION_MANAGEMENT.GET_MISSIONS,
    },
    {
      title: "اعلان",
      icon: Bell,
      path: "/admin/notification",
      showIfHasAnyPermission: true,
    },
    {
      title: "امتیازات",
      icon: Coins,
      path: "/admin/points",
      showIfHasAnyPermission: true,
    },
    {
      title: "امتیازات کاربران",
      icon: Coins,
      path: "/admin/point",
      showIfHasAnyPermission: true,
    },
    {
      title: "فرایند",
      icon: Activity,
      path: "/admin/process",
      showIfHasAnyPermission: true,
    },
    {
      title: "گزارش",
      icon: BarChart3,
      path: "/admin/report",
      showIfHasAnyPermission: true,
    },
    {
      title: "پاداش",
      icon: Gift,
      path: "/admin/reward",
      showIfHasAnyPermission: true,
    },
    {
      title: "کیف پول",
      icon: Wallet,
      path: "/admin/wallet",
      showIfHasAnyPermission: true,
    },
  ];

  const drawerContent = (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <Box
        sx={{
          p: 3,
          background: "linear-gradient(to left, #dc2626, #b91c1c)",
          color: "white",
          flexShrink: 0,
        }}
      >
        <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              bgcolor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: 2,
              p: 2,
              mb: 2,
              cursor: "pointer",
              transition: "all 0.3s",
              "&:hover": {
                bgcolor: "rgba(255, 255, 255, 0.15)",
              },
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography sx={{ fontWeight: 900, fontSize: 18 }}>ف</Typography>
            </Box>
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: "bold",
                background: "linear-gradient(to left, white, rgba(255, 255, 255, 0.8))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              فری‌نت
            </Typography>
          </Box>
        </Link>
        <Typography variant="h6" sx={{ textAlign: "center", fontWeight: "bold" }}>
          پنل مدیریت
        </Typography>
        <Typography
          variant="caption"
          sx={{ textAlign: "center", display: "block", mt: 0.5, opacity: 0.8 }}
        >
          مدیریت سیستم
        </Typography>
        <Divider sx={{ mt: 2, bgcolor: "rgba(255, 255, 255, 0.2)" }} />
      </Box>

      {/* Navigation */}
      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          p: 2,
          // Hide scrollbar
          scrollbarWidth: "none", // Firefox
          "&::-webkit-scrollbar": {
            display: "none", // Chrome, Safari, Edge
          },
        }}
      >
        <List sx={{ p: 0 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.path}
                  onClick={handleLinkClick}
                  sx={{
                    borderRadius: 2,
                    bgcolor: isActive ? "rgba(220, 38, 38, 0.1)" : "transparent",
                    color: isActive ? "#dc2626" : "text.primary",
                    borderRight: isActive ? "4px solid #dc2626" : "none",
                    flexDirection: "row-reverse", // RTL: icon on right, text on left
                    "&:hover": {
                      bgcolor: isActive ? "rgba(220, 38, 38, 0.15)" : "rgba(220, 38, 38, 0.05)",
                      transform: "translateX(-4px)",
                    },
                    transition: "all 0.2s",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive ? "#dc2626" : "inherit",
                      justifyContent: "flex-end", // RTL: icon on right
                    }}
                  >
                    <Icon size={20} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.title}
                    sx={{
                      textAlign: "right", // RTL: text aligned to right
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}

          {permissions.length > 0 && (
            <>
              <Divider sx={{ my: 2 }} />
              <Typography
                variant="caption"
                sx={{
                  px: 2,
                  py: 1,
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "0.75rem",
                  display: "block",
                }}
              >
                سرویس‌ها
              </Typography>

              {serviceItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                let shouldShow = false;

                if (item.permission) {
                  shouldShow = hasPermission(item.permission);
                } else if (item.showIfHasAnyPermission) {
                  shouldShow = permissions.length > 0;
                }

                if (!shouldShow) return null;

                if (item.isButton) {
                  return (
                    <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                      <ListItemButton
                        onClick={item.onClick}
                        sx={{
                          borderRadius: 2,
                          bgcolor: isActive ? "rgba(220, 38, 38, 0.1)" : "transparent",
                          color: isActive ? "#dc2626" : "text.primary",
                          borderRight: isActive ? "4px solid #dc2626" : "none",
                          flexDirection: "row-reverse", // RTL: icon on right, text on left
                          "&:hover": {
                            bgcolor: isActive ? "rgba(220, 38, 38, 0.15)" : "rgba(220, 38, 38, 0.05)",
                            transform: "translateX(-4px)",
                          },
                          transition: "all 0.2s",
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 40,
                            color: isActive ? "#dc2626" : "inherit",
                            justifyContent: "flex-end", // RTL: icon on right
                          }}
                        >
                          <Icon size={20} />
                        </ListItemIcon>
                        <ListItemText
                          primary={item.title}
                          sx={{
                            textAlign: "right", // RTL: text aligned to right
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                }

                return (
                  <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      component={Link}
                      href={item.path}
                      onClick={handleLinkClick}
                      sx={{
                        borderRadius: 2,
                        bgcolor: isActive ? "rgba(220, 38, 38, 0.1)" : "transparent",
                        color: isActive ? "#dc2626" : "text.primary",
                        borderRight: isActive ? "4px solid #dc2626" : "none",
                        flexDirection: "row-reverse", // RTL: icon on right, text on left
                        "&:hover": {
                          bgcolor: isActive ? "rgba(220, 38, 38, 0.15)" : "rgba(220, 38, 38, 0.05)",
                          transform: "translateX(-4px)",
                        },
                        transition: "all 0.2s",
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 40,
                          color: isActive ? "#dc2626" : "inherit",
                          justifyContent: "flex-end", // RTL: icon on right
                        }}
                      >
                        <Icon size={20} />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.title}
                        sx={{
                          textAlign: "right", // RTL: text aligned to right
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </>
          )}
        </List>
      </Box>

      {/* Footer Actions */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: "divider", bgcolor: "rgba(254, 242, 242, 0.5)", flexShrink: 0 }}>
        {isImpersonating && (
          <Button
            fullWidth
            variant="contained"
            startIcon={<ArrowLeftRight size={20} />}
            onClick={handleSwitchBackToAdmin}
            sx={{
              mb: 1,
              bgcolor: "#dc2626",
              "&:hover": {
                bgcolor: "#b91c1c",
              },
            }}
          >
            بازگشت به ادمین
          </Button>
        )}
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogOut size={20} />}
          onClick={handleLogout}
          sx={{
            color: "#dc2626",
            borderColor: "#dc2626",
            "&:hover": {
              borderColor: "#b91c1c",
              bgcolor: "rgba(220, 38, 38, 0.05)",
            },
          }}
        >
          خروج
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            borderLeft: "none",
            position: "relative",
            height: "100vh",
            overflow: "hidden",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            height: "100vh",
            overflow: "hidden",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}

