"use client";

import { useState } from "react";
import { MANAGEMENT_DIVISIONS, MANAGEMENT_YEARS } from "@/data/himti";
import { AccordionCard } from "./AccordionCard";
import { YearSidebar } from "./YearSidebar";

export function ManagementClient() {
  const [selectedYear, setSelectedYear] = useState(MANAGEMENT_YEARS[0]);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MANAGEMENT_DIVISIONS.map((d) => [d.id, Boolean(d.defaultOpen)]))
  );

  function toggleDivision(id: string) {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-5 lg:flex-row lg:items-start lg:px-8 xl:px-[60px]">
      <YearSidebar selectedYear={selectedYear} onSelectYear={setSelectedYear} />

      <div className="flex flex-1 flex-col gap-5">
        {MANAGEMENT_DIVISIONS.map((division) => (
          <AccordionCard
            key={division.id}
            title={division.title}
            isOpen={Boolean(openIds[division.id])}
            onToggle={() => toggleDivision(division.id)}
          >
            <div className="flex flex-col gap-6">
              {division.groups.map((group) => (
                <div key={group.heading} className="flex flex-col gap-6">
                  <h3 className="text-[18px] font-normal leading-[1.7] text-[#18A800]">
                    {group.heading}
                  </h3>

                  <div className="flex flex-col gap-6">
                    {group.members.map((member, index) => (
                      <div
                        key={`${group.heading}-${member.name}-${index}`}
                        className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6"
                      >
                        <div
                          aria-label={`Foto ${member.name}`}
                          className="striped-placeholder-sm h-[132px] w-[132px] shrink-0 rounded-[13.2px]"
                        />
                        <div className="flex flex-col gap-2 text-[16px] leading-[1.7] text-black">
                          <p className="font-semibold">{member.name}</p>
                          <p>{member.cohort}</p>
                          <p className="break-all">{member.email}</p>
                          <p>{member.phone}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AccordionCard>
        ))}
      </div>
    </main>
  );
}
