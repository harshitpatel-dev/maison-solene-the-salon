"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import SmartLink from "@/components/SmartLink";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { useCart } from "@/context/CartContext";
import { BRAND, NAV_LINKS } from "@/lib/content";

const isSection = (pathname, href) => pathname === href || pathname.startsWith(`${href}/`);

/** Desktop link with a submenu: opens on mouse hover, tap or keyboard. */
function NavDropdown({ link, pathname }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const pointer = useRef("");

  useEffect(() => setOpen(false), [pathname]);

  return (
    <li
      className="relative flex items-center"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        toggleRef.current?.focus();
      }}
    >
      <SmartLink
        href={link.href}
        className="nav-link"
        data-active={isSection(pathname, link.href) || undefined}
        onClick={() => setOpen(false)}
      >
        {link.label}
      </SmartLink>
      <button
        ref={toggleRef}
        type="button"
        className="-mr-2 grid h-11 w-7 cursor-pointer place-items-center"
        aria-expanded={open}
        aria-controls="treatments-menu"
        aria-label={`${link.label} menu`}
        onPointerDown={(event) => (pointer.current = event.pointerType)}
        onClick={(event) => {
          // A mouse has already opened it by hovering, so a click must not close it.
          const byMouse = event.detail > 0 && pointer.current === "mouse";
          setOpen((value) => (byMouse ? true : !value));
        }}
      >
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          aria-hidden="true"
          className={`transition-transform duration-500 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id="treatments-menu"
        className={`absolute top-full -left-6 pt-4 transition-[opacity,translate,visibility] duration-500 ease-silk ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="w-64 border border-brandy/15 bg-ivory py-3 shadow-[0_18px_40px_rgb(48_37_34/0.12)]">
          {link.children.map((child) => (
            <li key={child.href}>
              <SmartLink
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className="block px-6 py-2.5 font-serif text-xl transition-colors duration-300 hover:bg-cream focus-visible:-outline-offset-2 aria-[current=page]:italic"
              >
                {child.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Navbar() {
  const lenis = useSmoothScroll();
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Close the menu on navigation; show the submenu already open within its section.
  useEffect(() => {
    setOpen(false);
    setExpanded(pathname.startsWith("/treatments"));
  }, [pathname]);

  // While the menu is open: freeze the page, keep focus inside the header, close on Escape.
  useEffect(() => {
    if (!open) return;

    const background = document.querySelectorAll("main, footer");
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = (event) => event.matches && setOpen(false);

    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    background.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      background.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, lenis]);

  // Runs before Lenis sees the click, so the anchor scroll isn't ignored.
  const closeForNavigation = () => {
    document.documentElement.style.overflow = "";
    document.querySelectorAll("main, footer").forEach((el) => (el.inert = false));
    lenis?.start();
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-brandy transition-colors duration-500 ${
        open
          ? "bg-cream"
          : scrolled
            ? "bg-cream/92 shadow-[0_1px_0_rgb(122_58_41/0.14)] backdrop-blur-md"
            : "bg-gradient-to-b from-cream/95 via-cream/70 to-transparent"
      }`}
    >
      <div
        className={`gutter flex items-center justify-between gap-3 transition-[height] duration-500 sm:gap-6 ${
          scrolled ? "h-18" : "h-22"
        }`}
      >
        <SmartLink
          href="/#home"
          onClick={open ? closeForNavigation : undefined}
          className="intro-fade font-serif text-[1.0625rem] font-medium tracking-[0.14em] whitespace-nowrap min-[23rem]:text-xl min-[23rem]:tracking-[0.18em] sm:text-2xl"
        >
          {BRAND.name}
        </SmartLink>

        <nav aria-label="Primary" className="intro-slide-down hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <NavDropdown key={link.href} link={link} pathname={pathname} />
              ) : (
                <li key={link.href}>
                  <SmartLink href={link.href} className="nav-link">
                    {link.label}
                  </SmartLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="intro-slide-down flex items-center gap-0 sm:gap-3">
          <button
            type="button"
            className="relative grid size-11 cursor-pointer place-items-center"
            onClick={() => {
              if (open) closeForNavigation();
              openCart();
            }}
            aria-label={`Open cart, ${count} ${count === 1 ? "treatment" : "treatments"}`}
            aria-haspopup="dialog"
          >
            <ShoppingBag size={21} strokeWidth={1.25} aria-hidden="true" />
            {count > 0 && (
              <span
                key={count}
                className="cart-badge absolute top-0.5 right-0 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brandy px-1 text-[0.625rem] font-medium text-ivory"
                aria-hidden="true"
              >
                {count}
              </span>
            )}
          </button>
          <SmartLink
            href="/booking"
            onClick={open ? closeForNavigation : undefined}
            className="btn btn-solid max-sm:hidden"
          >
            Book an appointment
          </SmartLink>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 cursor-pointer place-items-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        data-lenis-prevent
        className={`gutter absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-cream pt-8 pb-12 transition-[opacity,visibility] duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-brandy/15">
                <div className="flex items-center justify-between gap-4">
                  <SmartLink
                    href={link.href}
                    onClick={closeForNavigation}
                    className="block grow py-4 font-serif text-4xl"
                  >
                    {link.label}
                  </SmartLink>
                  {link.children && (
                    <button
                      type="button"
                      className="grid size-12 flex-none cursor-pointer place-items-center"
                      aria-expanded={expanded}
                      aria-controls="mobile-submenu"
                      aria-label={`${link.label} menu`}
                      onClick={() => setExpanded((value) => !value)}
                    >
                      <ChevronDown
                        strokeWidth={1.25}
                        aria-hidden="true"
                        className={`transition-transform duration-500 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>
                {link.children && (
                  <ul id="mobile-submenu" hidden={!expanded} className="pb-4">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <SmartLink
                          href={child.href}
                          onClick={closeForNavigation}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className="block py-3 pl-4 font-serif text-2xl text-ink aria-[current=page]:text-brandy aria-[current=page]:italic"
                        >
                          {child.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <SmartLink href="/booking" onClick={closeForNavigation} className="btn btn-solid mt-10 w-full">
          Book an appointment
        </SmartLink>
      </div>
    </header>
  );
}
