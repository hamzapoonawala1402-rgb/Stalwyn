"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { track } from "@/components/track";

export function TrackedLink({
  href,
  className,
  cta,
  children,
}: {
  href: string;
  className?: string;
  cta: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link
      className={className}
      href={href}
      onClick={() => track("employer_cta_click", { cta, page: pathname })}
    >
      {children}
    </Link>
  );
}
