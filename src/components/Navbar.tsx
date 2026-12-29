"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_ITEMS, type NavItem } from "@/data/himti";
import { ArrowRightIcon, MenuDotsIcon } from "./Icons";

interface NavbarProps {
  theme: "dark" | "light";
  active: NavItem["key"];
  floating?: boolean;
}

export function Navbar({ theme, active, floating = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = theme === "dark";
  const cardBg = isDark ? "bg-[#121316]" : "bg-white";
  const dropdownBg = isDark
    ? "bg-[#121316] border border-[#3A3A3C]"
    : "bg-white border border-[#D5D5D5]";

  return (
    <>
      {/* Desktop Navbar (lg+) — exact FigCraft 160 + 20 + 960 + 20 + 160 = 1320px */}
      <nav
        aria-label="Navigasi Utama"
        className={`hidden lg:flex items-center justify-between gap-5 ${
          floating
            ? "absolute top-[30px] left-5 right-5 z-20"
            : "mx-auto w-full max-w-[1440px] px-8 xl:px-[60px] pt-[60px]"
        }`}
      >
        <Link
          href="/"
          className={`${cardBg} flex h-[80px] w-[140px] xl:w-[160px] shrink-0 items-center justify-center rounded-[8px] transition-opacity hover:opacity-90`}
        >
          <Image
            src="/assets/logo-himti.svg"
            alt="HIMTI Paramadina"
            width={80}
            height={36}
            priority
            className="h-[36px] w-[80px]"
          />
        </Link>

        <div
          className={`${cardBg} flex h-[80px] flex-1 max-w-[960px] items-center justify-center rounded-[10px] p-[10px]`}
        >
          <ul className="flex h-[60px] w-full items-center justify-between gap-1 xl:gap-[11px]">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === active;
              return (
                <li key={item.key} className="flex-1">
                  <Link
                    href={item.href}
                    className={`flex h-[60px] w-full items-center justify-center rounded-[8px] px-2 text-center text-[15px] xl:text-[16px] leading-[1.7] text-[#18A800] transition-colors ${
                      isActive
                        ? "border border-[#18A800]"
                        : isDark
                          ? "hover:bg-white/[0.04]"
                          : "hover:bg-[#18A800]/[0.06]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <Link
          href="mailto:himti@paramadina.ac.id"
          className={`${cardBg} flex h-[80px] w-[145px] xl:w-[160px] shrink-0 items-center justify-center gap-1 rounded-[8px] text-[15px] xl:text-[16px] leading-[1.7] text-[#18A800] transition-colors ${
            isDark ? "hover:bg-[#1b1d21]" : "hover:bg-[#fafafa]"
          }`}
        >
          <ArrowRightIcon className="h-5 w-5 xl:h-6 xl:w-6 shrink-0" />
          <span>contact us.</span>
        </Link>
      </nav>

      {/* Mobile Navbar (<lg) — matches Compro / Mobile / Home */}
      <nav
        aria-label="Navigasi Mobile"
        className={`relative z-30 flex lg:hidden w-full items-center justify-between ${
          floating ? "px-5 pt-5" : "px-5 pt-5"
        }`}
      >
        <Link
          href="/"
          className="flex h-[39px] w-[60px] items-center justify-center rounded-[10px] bg-[#18A800]"
          aria-label="HIMTI Home"
        >
          <Image
            src="/assets/logo-himti-white.svg"
            alt="HIMTI"
            width={40}
            height={18}
            priority
            className="h-[18px] w-[40px]"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu navigasi"
          className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#18A800] text-[#DDE5E9] transition-opacity hover:opacity-90"
        >
          <MenuDotsIcon className="h-6 w-6" />
        </button>

        {menuOpen && (
          <div
            className={`${dropdownBg} absolute top-[72px] left-5 right-5 rounded-[10px] p-3 shadow-lg`}
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.key === active;
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex h-11 items-center rounded-[8px] px-4 text-[15px] text-[#18A800] transition-colors ${
                        isActive
                          ? "border border-[#18A800]"
                          : isDark
                            ? "hover:bg-white/[0.04]"
                            : "hover:bg-[#18A800]/[0.06]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-1">
                <Link
                  href="mailto:himti@paramadina.ac.id"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 items-center gap-2 rounded-[8px] bg-[#18A800] px-4 text-[15px] font-medium text-[#121316]"
                >
                  <ArrowRightIcon className="h-5 w-5" />
                  <span>contact us.</span>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}
