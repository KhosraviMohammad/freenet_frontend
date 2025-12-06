"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
  Collapse,
} from "@mui/material";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  LogOut,
  ArrowLeftRight,
} from "lucide-react";
import { menuItems, providerMenuItems, serviceItems, menuGroups } from "./menuItems";
import { authService } from "@/services/auth";
import { userService } from "@/services/users";
import { usePermissions } from "@/hooks/usePermissions";
import { toast } from "sonner";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const drawerWidth = 256;

export default function AdminSidebar({ mobileOpen, onMobileClose }: AdminSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [isImpersonating, setIsImpersonating] = useState(false);
  const { hasPermission, permissions, role } = usePermissions();
  
  // Determine which menu to show based on role
  const isProvider = role === "CONTENT_PROVIDER";
  const currentMenuItems = isProvider ? providerMenuItems : menuItems;
  
  // Initialize open group based on current pathname (only one group can be open at a time)
  const getInitialOpenGroup = (): string | null => {
    for (const group of menuGroups) {
      const hasActiveItem = group.items.some((item) => pathname === item.path);
      if (hasActiveItem) {
        return group.title;
      }
    }
    return null;
  };
  
  const [openGroup, setOpenGroup] = useState<string | null>(getInitialOpenGroup());
  
  // Update open group when pathname changes
  useEffect(() => {
    for (const group of menuGroups) {
      const hasActiveItem = group.items.some((item) => pathname === item.path);
      if (hasActiveItem) {
        setOpenGroup(group.title);
        break;
      }
    }
  }, [pathname]);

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

  const handleGroupToggle = (groupTitle: string) => {
    // If clicking the same group, close it. Otherwise, open the new group and close others
    setOpenGroup((prev) => (prev === groupTitle ? null : groupTitle));
  };

  // Add onClick handler to form builder item
  const serviceItemsWithHandlers = serviceItems.map((item) => {
    if (item.path === "/admin/form-builder" && item.isButton) {
      return {
        ...item,
        onClick: handleFormBuilderClick,
      };
    }
    return item;
  });

  const drawerContent = (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <Box
        sx={{
          p: 3,
          background: "linear-gradient(to left, #800020, #600010)",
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
                position: "relative",
                width: "100%",
                height: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src="/images/logo.png"
                alt="Lotus Tel Logo"
                width={180}
                height={60}
                style={{
                  objectFit: "contain",
                  maxWidth: "100%",
                  height: "auto",
                }}
                priority
              />
            </Box>
          </Box>
        </Link>
        <Typography variant="h6" sx={{ textAlign: "center", fontWeight: "bold" }}>
          {isProvider ? "پنل تامین‌کننده" : "پنل مدیریت"}
        </Typography>
        <Typography
          variant="caption"
          sx={{ textAlign: "center", display: "block", mt: 0.5, opacity: 0.8 }}
        >
          {isProvider ? "مدیریت محتوا" : "مدیریت سیستم"}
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
          {currentMenuItems.map((item) => {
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
                    bgcolor: isActive ? "rgba(128, 0, 32, 0.2)" : "transparent",
                    color: isActive ? "#800020" : "text.primary",
                    borderLeft: isActive ? "4px solid #800020" : "none",
                    fontWeight: isActive ? "bold" : "normal",
                    "&:hover": {
                      bgcolor: isActive ? "rgba(128, 0, 32, 0.25)" : "rgba(128, 0, 32, 0.05)",
                      transform: "translateX(4px)",
                    },
                    transition: "all 0.2s",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive ? "#800020" : "inherit",
                    }}
                  >
                    <Icon size={20} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.title}
                    primaryTypographyProps={{
                      fontWeight: isActive ? "bold" : "normal",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}

          {!isProvider && permissions.length > 0 && (
            <>
              <Divider sx={{ my: 2 }} />
              <Typography
                variant="caption"
                sx={{
                  px: 2,
                  py: 1,
                  color: "#800020",
                  fontWeight: "bold",
                  fontSize: "0.75rem",
                  display: "block",
                }}
              >
                سرویس‌ها
              </Typography>

              {/* Menu Groups */}
              {menuGroups.map((group) => {
                // Check if any item in the group should be shown
                const hasVisibleItem = group.items.some((item) => {
                  if (item.permission) {
                    return hasPermission(item.permission);
                  } else if (item.showIfHasAnyPermission) {
                    return permissions.length > 0;
                  }
                  return true;
                });

                if (!hasVisibleItem) return null;

                const isGroupOpen = openGroup === group.title;
                const hasActiveItem = group.items.some(
                  (item) => pathname === item.path
                );

                return (
                  <Box key={group.title}>
                    <ListItem disablePadding sx={{ mb: 0.5 }}>
                      <ListItemButton
                        onClick={() => handleGroupToggle(group.title)}
                        sx={{
                          borderRadius: 2,
                          bgcolor: isGroupOpen
                            ? "rgba(128, 0, 32, 0.15)"
                            : hasActiveItem
                            ? "rgba(128, 0, 32, 0.1)"
                            : "transparent",
                          color: isGroupOpen || hasActiveItem ? "#800020" : "text.primary",
                          borderLeft: isGroupOpen || hasActiveItem
                            ? "4px solid #800020"
                            : "none",
                          fontWeight: isGroupOpen || hasActiveItem ? "bold" : "normal",
                          "&:hover": {
                            bgcolor: isGroupOpen
                              ? "rgba(128, 0, 32, 0.2)"
                              : hasActiveItem
                              ? "rgba(128, 0, 32, 0.15)"
                              : "rgba(128, 0, 32, 0.05)",
                          },
                          transition: "all 0.2s",
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 40,
                            color: isGroupOpen || hasActiveItem ? "#800020" : "inherit",
                          }}
                        >
                          {isGroupOpen ? (
                            <ChevronUp size={20} />
                          ) : (
                            <ChevronDown size={20} />
                          )}
                        </ListItemIcon>
                        <ListItemText
                          primary={group.title}
                          primaryTypographyProps={{
                            fontWeight: isGroupOpen || hasActiveItem ? "bold" : "normal",
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                    <Collapse in={isGroupOpen} timeout="auto" unmountOnExit>
                      <List component="div" disablePadding>
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const isActive = pathname === item.path;
                          let shouldShow = false;

                          if (item.permission) {
                            shouldShow = hasPermission(item.permission);
                          } else if (item.showIfHasAnyPermission) {
                            shouldShow = permissions.length > 0;
                          } else {
                            shouldShow = true;
                          }

                          if (!shouldShow) return null;

                          return (
                            <ListItem
                              key={item.path}
                              disablePadding
                              sx={{ mb: 0.5, pl: 4 }}
                            >
                              <ListItemButton
                                component={Link}
                                href={item.path}
                                onClick={handleLinkClick}
                                sx={{
                                  borderRadius: 2,
                                  bgcolor: isActive
                                    ? "rgba(128, 0, 32, 0.2)"
                                    : "transparent",
                                  color: isActive ? "#800020" : "text.primary",
                                  borderLeft: isActive
                                    ? "4px solid #800020"
                                    : "none",
                                  fontWeight: isActive ? "bold" : "normal",
                                  "&:hover": {
                                    bgcolor: isActive
                                      ? "rgba(128, 0, 32, 0.25)"
                                      : "rgba(128, 0, 32, 0.05)",
                                    transform: "translateX(4px)",
                                  },
                                  transition: "all 0.2s",
                                }}
                              >
                                <ListItemIcon
                                  sx={{
                                    minWidth: 40,
                                    color: isActive ? "#800020" : "inherit",
                                  }}
                                >
                                  <Icon size={18} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={item.title}
                                  primaryTypographyProps={{
                                    fontSize: "0.875rem",
                                    fontWeight: isActive ? "bold" : "normal",
                                  }}
                                />
                              </ListItemButton>
                            </ListItem>
                          );
                        })}
                      </List>
                    </Collapse>
                  </Box>
                );
              })}

              {/* Other Service Items */}
              {serviceItemsWithHandlers.map((item) => {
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
                          borderLeft: isActive ? "4px solid #dc2626" : "none",
                          "&:hover": {
                            bgcolor: isActive ? "rgba(220, 38, 38, 0.15)" : "rgba(220, 38, 38, 0.05)",
                            transform: "translateX(4px)",
                          },
                          transition: "all 0.2s",
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 40,
                            color: isActive ? "#800020" : "inherit",
                          }}
                        >
                          <Icon size={20} />
                        </ListItemIcon>
                        <ListItemText
                          primary={item.title}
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
                        borderLeft: isActive ? "4px solid #dc2626" : "none",
                        "&:hover": {
                          bgcolor: isActive ? "rgba(220, 38, 38, 0.15)" : "rgba(220, 38, 38, 0.05)",
                          transform: "translateX(4px)",
                        },
                        transition: "all 0.2s",
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 40,
                          color: isActive ? "#800020" : "inherit",
                        }}
                      >
                        <Icon size={20} />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.title}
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
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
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
            color: "#800020",
            borderColor: "#800020",
            "&:hover": {
              borderColor: "#600010",
              bgcolor: "rgba(128, 0, 32, 0.05)",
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
          zIndex: 30,
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            borderLeft: "none",
            position: "fixed",
            height: "100vh",
            overflow: "hidden",
            top: 0,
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

