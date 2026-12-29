"use client";

import type { ReactNode } from "react";
import { ChevronDownIcon } from "./Icons";

interface AccordionCardProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function AccordionCard({ title, isOpen, onToggle, children }: AccordionCardProps) {
  return (
    <section className="overflow-hidden rounded-[10px] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex min-h-[73px] w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#fafafa]"
      >
        <h2 className="text-[20px] sm:text-[22px] font-normal leading-[1.5] text-[#18A800]">
          {title}
        </h2>
        <ChevronDownIcon
          className={`h-8 w-8 shrink-0 text-[#18A800] transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {isOpen && <div className="px-5 pb-6 pt-1">{children}</div>}
    </section>
  );
}
