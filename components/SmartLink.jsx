"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Internal link. A hash on the current page stays a plain anchor so Lenis can glide
 * to it; everything else navigates client-side, which keeps the cart and layout alive.
 * Hash positions on a new page are handled by RouteEffects.
 */
export default function SmartLink({ href, children, ...props }) {
  const pathname = usePathname();
  const [path, hash] = href.split("#");

  if (hash !== undefined && (path || pathname) === pathname) {
    return (
      <a href={`#${hash}`} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} scroll={hash === undefined} {...props}>
      {children}
    </Link>
  );
}
