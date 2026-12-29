"use client";

import { MANAGEMENT_YEARS } from "@/data/himti";

interface YearSidebarProps {
  selectedYear: string;
  onSelectYear: (year: string) => void;
}

export function YearSidebar({ selectedYear, onSelectYear }: YearSidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-3 lg:w-[203px] lg:gap-5">
      <div className="flex h-[60px] items-center justify-center rounded-[10px] bg-white px-4 text-center text-[16px] leading-[1.7] text-black">
        Tahun Kepengurusan
      </div>

      <div className="flex flex-row gap-3 overflow-x-auto pb-1 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0">
        {MANAGEMENT_YEARS.map((year) => {
          const isActive = year === selectedYear;
          return (
            <button
              key={year}
              type="button"
              onClick={() => onSelectYear(year)}
              className={`flex h-[60px] shrink-0 items-center justify-center rounded-[10px] bg-white px-6 text-[16px] leading-[1.7] transition-colors lg:w-full ${
                isActive
                  ? "border border-[#18A800] text-[#18A800]"
                  : "border border-transparent text-black hover:border-[#18A800]/50 hover:text-[#18A800]"
              }`}
            >
              {year}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
