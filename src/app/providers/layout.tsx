"use client";

import AdminLayoutContent from "@/components/layout/AdminLayoutContent";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  console.log("p")

  return <AdminLayoutContent>{children}</AdminLayoutContent>;
}

