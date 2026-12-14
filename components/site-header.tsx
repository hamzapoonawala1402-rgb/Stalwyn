"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { industryNav, solutionNav } from "@/lib/content";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const baseId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        setMenuOpen(false);
      }
    }
    function onPointer(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  function closeAll() {
    setPanel(null);
    setMenuOpen(false);
  }

  function togglePanel(id: string) {
    setPanel((current) => (current === id ? null : id));
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap top">
        <Link className="brand" href="/" onClick={closeAll}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark.svg" alt="" width={38} height={38} />
          <span>
            Stalwyn
            <small>WORKFORCE</small>
          </span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => {
            setMenuOpen((open) => !open);
            setPanel(null);
          }}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" aria-label="Main" data-open={menuOpen ? "" : undefined}>
          <div className="menu">
            <button
              type="button"
              aria-expanded={panel === "solutions"}
              aria-controls={`${baseId}-solutions`}
              onClick={() => togglePanel("solutions")}
            >
              Staffing solutions
            </button>
            <div
              id={`${baseId}-solutions`}
              className="menu-panel menu-panel-simple"
              hidden={panel === "solutions" ? undefined : true}
              role="group"
              aria-label="Staffing solutions"
            >
              {solutionNav.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeAll}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="menu">
            <button
              type="button"
              aria-expanded={panel === "industries"}
              aria-controls={`${baseId}-industries`}
              onClick={() => togglePanel("industries")}
            >
              Industries
            </button>
            <div
              id={`${baseId}-industries`}
              className="menu-panel"
              hidden={panel === "industries" ? undefined : true}
              role="group"
              aria-label="Industries"
            >
              {industryNav.map((group) => (
                <div key={group.title}>
                  <p>{group.title}</p>
                  {group.links.map((item) => (
                    <Link key={item.label} href={item.href} onClick={closeAll}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <Link href="/locations" onClick={closeAll}>
            Locations
          </Link>
          <Link href="/insights" onClick={closeAll}>
            Insights
          </Link>
          <Link className="nav-secondary" href="/job-seekers" onClick={closeAll}>
            Job seekers
          </Link>
          <Link className="button nav-cta" href="/request-staff" onClick={closeAll}>
            Request staff
          </Link>
        </nav>
      </div>
    </header>
  );
}
