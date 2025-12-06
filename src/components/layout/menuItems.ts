import {
  LayoutDashboard,
  Users,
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
  Key,
  Building,
  Megaphone,
  Folder,
} from "lucide-react";
import { PERMISSIONS } from "@/constants/permissions";
import { PermissionName } from "@/interfaces/permission";

export interface MenuItem {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  path: string;
  alwaysVisible?: boolean;
  permission?: PermissionName;
  showIfHasAnyPermission?: boolean;
  isButton?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

// Admin Menu Items
export const menuItems: MenuItem[] = [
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

// Provider Menu Items
export const providerMenuItems: MenuItem[] = [
  {
    title: "داشبورد",
    icon: LayoutDashboard,
    path: "/providers/dashboard",
    alwaysVisible: true,
  },
  {
    title: "پروفایل من",
    icon: UserCircle,
    path: "/providers/profile",
    alwaysVisible: true,
  },
  {
    title: "کمپین‌ها",
    icon: Megaphone,
    path: "/providers/campaigns",
    alwaysVisible: true,
  },
  {
    title: "ماموریت‌ها",
    icon: Flag,
    path: "/providers/mission",
    alwaysVisible: true,
  },
];

// Menu Groups
export const menuGroups: MenuGroup[] = [
  {
    title: "مدیریت کمپین",
    items: [
      {
        title: "کمپین",
        icon: Megaphone,
        path: "/admin/campaigns",
        showIfHasAnyPermission: true,
      },
      {
        title: "گروه‌های کمپین",
        icon: Folder,
        path: "/admin/campaign-groups",
        showIfHasAnyPermission: true,
      },
      {
        title: "ماموریت",
        icon: Flag,
        path: "/admin/mission",
        // permission: PERMISSIONS.MISSION_MANAGEMENT.GET_MISSIONS,
        showIfHasAnyPermission: true,
      },
      {
        title: "جوایز",
        icon: Gift,
        path: "/admin/reward",
        showIfHasAnyPermission: true,
      },
      {
        title: "امتیازات",
        icon: Coins,
        path: "/admin/points",
        showIfHasAnyPermission: true,
      },
      {
        title: "نوع امتیاز",
        icon: Coins,
        path: "/admin/point-types",
        showIfHasAnyPermission: true,
      },
    ],
  },
  {
    title: "مدیریت کاربران",
    items: [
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
        title: "تامین کنندگان",
        icon: Building,
        path: "/admin/providers",
        permission: PERMISSIONS.PROVIDER_MANAGEMENT.VIEW_PROVIDERS,
      },
      {
        title: "گروه‌ها",
        icon: Users,
        path: "/admin/groups",
        permission: PERMISSIONS.GROUP_MANAGEMENT.VIEW_GROUPS,
      },
    ],
  },
];

// Other service items (not in groups)
export const serviceItems: MenuItem[] = [
  {
    title: "دسترسی‌ها",
    icon: Key,
    path: "/admin/permissions",
    permission: PERMISSIONS.PERMISSION_MANAGEMENT.GET_PERMISSION_LIST,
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
    showIfHasAnyPermission: true,
  },
  {
    title: "رسانه",
    icon: Image,
    path: "/admin/media",
    showIfHasAnyPermission: true,
  },
  {
    title: "اعلان",
    icon: Bell,
    path: "/admin/notification",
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
    title: "کیف پول",
    icon: Wallet,
    path: "/admin/wallet",
    showIfHasAnyPermission: true,
  },
];

