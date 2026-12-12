import {
  LayoutDashboard,
  Newspaper,
  Flame,
  LayoutGrid,
  MapPin,
  Tags,
  Megaphone,
  Image as ImageIcon,
  Settings,
  Globe,
  Users,
} from "lucide-react";

import type { SidebarItems } from "@/types/sidebar.type";

// ==========================================
// ADMIN ROUTES
// ==========================================

export const adminRoutes: SidebarItems = [
  // ১. ওভারভিউ
  {
    title: "সারসংক্ষেপ",
    items: [
      {
        title: "ড্যাশবোর্ড",
        url: "/administrator",
        icon: LayoutDashboard,
      },
    ],
  },

  // ২. সংবাদ ও কনটেন্ট ব্যবস্থাপনা
  {
    title: "সংবাদ ও কনটেন্ট",
    items: [
      {
        title: "সকল সংবাদ",
        url: "/articles",
        icon: Newspaper,
      },
      {
        title: "ব্রেকিং নিউজ",
        url: "/articles/breaking",
        icon: Flame,
      },
    ],
  },

  // ৩. ক্যাটাগরি ও অবস্থান ব্যবস্থাপনা
  {
    title: "ক্যাটাগরি ও অবস্থান",
    items: [
      {
        title: "ক্যাটাগরিসমূহ",
        url: "/categories",
        icon: LayoutGrid,
      },
      {
        title: "বিভাগ ও জেলা",
        url: "/locations",
        icon: MapPin,
      },
      {
        title: "ট্যাগ ও কীওয়ার্ড",
        url: "/tags",
        icon: Tags,
      },
    ],
  },

  // ৪. মিডিয়া ও বিজ্ঞাপন ব্যবস্থাপনা
  {
    title: "মিডিয়া ও বিজ্ঞাপন",
    items: [
      {
        title: "মিডিয়া গ্যালারি",
        url: "/media",
        icon: ImageIcon,
      },
      {
        title: "বিজ্ঞাপন ব্যবস্থাপনা",
        url: "/ads",
        icon: Megaphone,
      },
    ],
  },

  // ৫. সেটিংস ও নিরাপত্তা
  {
    title: "সেটিংস ও নিরাপত্তা",
    items: [
      {
        title: "সেটিংস",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
];

// ==========================================
// SUPER ADMIN ONLY ROUTES
// User Management is restricted to SUPER_ADMIN
// ==========================================

export const superAdminRoutes: SidebarItems = [
  adminRoutes[0],

  {
    title: "ব্যবহারকারী ব্যবস্থাপনা",
    items: [
      {
        title: "সকল ব্যবহারকারী",
        url: "/administrator/users",
        icon: Users,
      },
    ],
  },

  ...adminRoutes.slice(1),
];
