"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { TrackedLink } from "@/components/tracked-link";
import type { NavLink } from "@/lib/navigation";

function Menu({
  id,
  label,
  items,
  open,
  pathname,
  onToggle,
  onNavigate,
}: {
  id: string;
  label: string;
  items: NavLink[];
  open: boolean;
  pathname: string;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `${id}-panel`;
  const current = items.some((item) => item.href === pathname);
  return (
    <div className="menu">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-current={current ? "true" : undefined}
        onClick={onToggle}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!open) onToggle();
            window.setTimeout(() => {
              document.getElementById(panelId)?.querySelector("a")?.focus();
            }, 0);
          }
        }}
      >
        {label}
      </button>
      <div id={panelId} className="menu-panel" hidden={!open} role="group" aria-label={label}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteNav({
  staffing,
  industries,
  about,
}: {
  staffing: NavLink[];
  industries: NavLink[];
  about: NavLink[];
}) {
  const pathname = usePathname();
  const baseId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".menu")) setOpenMenu(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function toggle(id: string) {
    setOpenMenu((current) => (current === id ? null : id));
  }

  function close() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  return (
    <>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={mobileOpen}
        aria-controls="primary-nav"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-nav" className={mobileOpen ? "is-open" : undefined} aria-label="Main">
        <Menu
          id={`${baseId}-staffing`}
          label="Staffing solutions"
          items={staffing}
          open={openMenu === "staffing"}
          pathname={pathname}
          onToggle={() => toggle("staffing")}
          onNavigate={close}
        />
        <Menu
          id={`${baseId}-industries`}
          label="Industries"
          items={industries}
          open={openMenu === "industries"}
          pathname={pathname}
          onToggle={() => toggle("industries")}
          onNavigate={close}
        />
        <Menu
          id={`${baseId}-about`}
          label="About us"
          items={about}
          open={openMenu === "about"}
          pathname={pathname}
          onToggle={() => toggle("about")}
          onNavigate={close}
        />
        <Link href="/insights" aria-current={pathname.startsWith("/insights") ? "page" : undefined} onClick={close}>
          Insights
        </Link>
        <Link href="/job-seekers" aria-current={pathname === "/job-seekers" ? "page" : undefined} onClick={close}>
          Job seekers
        </Link>
        <TrackedLink className="button nav-cta" href="/request-staff" cta="header">
          Request staff
        </TrackedLink>
      </nav>
    </>
  );
}
