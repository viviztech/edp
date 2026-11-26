"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { PanelLeft, Building2, ExternalLink, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar, SidebarContent, SidebarHeader, SidebarProvider, useSidebar } from "@/components/ui/sidebar";

type StaffSidebarProps = { locale: "en" | "ta"; organizationName?: string; currentPage: string; children: ReactNode };

export function StaffSidebarFrame(props: StaffSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  return <aside className="staff-sidebar" data-collapsed={collapsed}>
    <SidebarProvider className="staff-sidebar-provider" open={!collapsed} onOpenChange={(open) => setCollapsed(!open)}>
      <StaffSidebarContent {...props} />
    </SidebarProvider>
  </aside>;
}

function StaffSidebarContent({ locale, organizationName, currentPage, children }: StaffSidebarProps) {
  const { open, openMobile, setOpenMobile, toggleSidebar } = useSidebar();
  const title = locale === "ta" ? "நிர்வாகம்" : "Administration";
  const menu = locale === "ta" ? "நிர்வாக மெனு" : "Admin menu";
  const brand = <SidebarHeader className="staff-sidebar-brand"><span className="staff-sidebar-brand-icon"><Building2 aria-hidden="true" /></span><span className="staff-sidebar-brand-copy"><strong>EDP</strong><small>{title}</small></span></SidebarHeader>;
  return <>
      <div className="staff-sidebar-desktop"><Sidebar collapsible="none">{brand}<SidebarContent>{children}</SidebarContent></Sidebar></div>
      <div className="staff-admin-bar">
        <Button variant="ghost" size="icon-sm" className="staff-desktop-toggle" aria-label={locale === "ta" ? "பக்கப்பட்டியை மாற்று" : "Toggle sidebar"} aria-expanded={open} onClick={toggleSidebar}><PanelLeft /></Button>
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetTrigger render={<Button variant="ghost" size="icon-sm" className="staff-mobile-toggle" aria-label={menu} />}><PanelLeft /></SheetTrigger>
          <SheetContent side="left" className="staff-mobile-sheet">
            <SheetHeader><SheetTitle>{title}</SheetTitle><SheetDescription>{organizationName}</SheetDescription></SheetHeader>
            <SidebarContent onClickCapture={(event) => { if ((event.target as HTMLElement).closest("a")) setOpenMobile(false); }}>{children}</SidebarContent>
          </SheetContent>
        </Sheet>
        <div className="staff-admin-breadcrumb"><span>{title}</span><span aria-hidden="true">/</span><strong>{currentPage}</strong></div>
        {organizationName && <span className="staff-admin-org" title={organizationName}>{organizationName}</span>}
        <Button nativeButton={false} variant="ghost" size="sm" render={<Link href={`/${locale}`} />}><ExternalLink data-icon="inline-start" />{locale === "ta" ? "இணையதளம்" : "View site"}</Button>
        <Button nativeButton={false} variant="outline" size="sm" render={<Link href={`/${locale}/account`} />}><UserRound data-icon="inline-start" />{locale === "ta" ? "கணக்கு" : "Account"}</Button>
      </div>
  </>;
}
