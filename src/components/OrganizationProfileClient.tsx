"use client";

import { useState } from "react";
import { MANAGEMENT_YEARS, ORG_PROFILE } from "@/data/himti";
import { AccordionCard } from "./AccordionCard";
import { YearSidebar } from "./YearSidebar";

type SectionKey = "kabinet" | "visi" | "misi" | "tujuan" | "struktur";

export function OrganizationProfileClient() {
  const [selectedYear, setSelectedYear] = useState(MANAGEMENT_YEARS[0]);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    kabinet: false,
    visi: false,
    misi: false,
    tujuan: false,
    struktur: false,
  });

  function toggleSection(key: SectionKey) {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-5 lg:flex-row lg:items-start lg:px-8 xl:px-[60px]">
      <YearSidebar selectedYear={selectedYear} onSelectYear={setSelectedYear} />

      <div className="flex flex-1 flex-col gap-5">
        {/* Static Organization Info Card */}
        <section className="rounded-[10px] bg-white p-5 sm:p-6">
          <h1 className="text-[20px] sm:text-[22px] font-normal leading-[1.5] text-[#18A800]">
            Nama Organisasi
          </h1>
          <p className="mt-6 text-[16px] leading-[1.7] text-black">{ORG_PROFILE.nama}</p>

          <h2 className="mt-10 text-[20px] sm:text-[22px] font-normal leading-[1.5] text-[#18A800]">
            Deskripsi Organisasi
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.7] text-black">
            {ORG_PROFILE.deskripsi.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Nama Kabinet */}
        <AccordionCard
          title="Nama Kabinet"
          isOpen={openSections.kabinet}
          onToggle={() => toggleSection("kabinet")}
        >
          <p className="text-[16px] leading-[1.7] text-black">{ORG_PROFILE.kabinet}</p>
        </AccordionCard>

        {/* Visi Organisasi */}
        <AccordionCard
          title="Visi Organisasi"
          isOpen={openSections.visi}
          onToggle={() => toggleSection("visi")}
        >
          <p className="text-[16px] leading-[1.7] text-black">{ORG_PROFILE.visi}</p>
        </AccordionCard>

        {/* Misi Organisasi */}
        <AccordionCard
          title="Misi Organisasi"
          isOpen={openSections.misi}
          onToggle={() => toggleSection("misi")}
        >
          <div className="flex flex-col gap-6">
            {ORG_PROFILE.misi.map((item) => (
              <div key={item.title} className="flex flex-col gap-3">
                <h3 className="text-[16px] font-bold leading-[1.7] text-black">{item.title}</h3>
                <p className="text-[16px] leading-[1.7] text-black">{item.description}</p>
              </div>
            ))}
          </div>
        </AccordionCard>

        {/* Tujuan Strategis Organisasi */}
        <AccordionCard
          title="Tujuan Strategis Organisasi"
          isOpen={openSections.tujuan}
          onToggle={() => toggleSection("tujuan")}
        >
          <ul className="flex flex-col gap-1 text-[16px] leading-[1.7] text-black">
            {ORG_PROFILE.tujuanStrategis.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </AccordionCard>

        {/* Struktur Organisasi */}
        <AccordionCard
          title="Struktur Organisasi"
          isOpen={openSections.struktur}
          onToggle={() => toggleSection("struktur")}
        >
          <div className="flex flex-col gap-6">
            <div
              aria-label="Diagram Struktur Organisasi"
              className="striped-placeholder h-[200px] sm:h-[300px] w-full rounded-[20px]"
            />

            <div className="flex flex-col">
              {ORG_PROFILE.struktur.map((division, idx) => (
                <div
                  key={division.title}
                  className={`flex flex-col gap-6 py-6 ${
                    idx === 0 ? "border-t border-[#D5D5D5]" : ""
                  } ${idx < ORG_PROFILE.struktur.length - 1 ? "border-b border-[#D5D5D5]" : ""}`}
                >
                  <h3 className="text-[16px] font-bold leading-[1.7] text-black">
                    {division.title}
                  </h3>
                  <p className="text-[16px] leading-[1.7] text-black">{division.description}</p>

                  <div>
                    <p className="text-[16px] leading-[1.7] text-black">Fungsi:</p>
                    <ol className="mt-1 list-decimal pl-5 text-[16px] leading-[1.7] text-black">
                      {division.fungsi.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <p className="text-[16px] leading-[1.7] text-black">Wewenang:</p>
                    <ol className="mt-1 list-decimal pl-5 text-[16px] leading-[1.7] text-black">
                      {division.wewenang.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AccordionCard>
      </div>
    </main>
  );
}
