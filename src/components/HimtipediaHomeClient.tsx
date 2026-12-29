"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HIMTIPEDIA_CATEGORIES } from "@/data/himti";
import { ArrowUpRightIcon, SearchIcon } from "./Icons";

export function HimtipediaHomeClient() {
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HIMTIPEDIA_CATEGORIES;
    return HIMTIPEDIA_CATEGORIES.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-5 lg:px-8 xl:px-[60px]">
      {/* Hero row */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="relative h-[260px] sm:h-[360px] lg:h-[434px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/assets/hero.jpg"
            alt="Tim HIMTI Paramadina"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex min-h-[300px] lg:h-[434px] flex-col items-center justify-center gap-6 rounded-[10px] bg-white px-6 py-10 sm:px-10 text-center">
          <h1 className="max-w-[570px] text-[28px] sm:text-[40px] font-normal leading-[1.3] text-[#18A800]">
            Explore the world of HIMTI Paramadina
          </h1>

          <label className="relative flex h-[60px] w-full max-w-[570px] items-center rounded-[30px] border border-[#D5D5D5] bg-[#FAFAFA] px-6 transition-colors focus-within:border-[#18A800]">
            <SearchIcon className="h-6 w-6 shrink-0 text-[#737373]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search here for everything about himti"
              className="w-full bg-transparent pl-5 text-[15px] sm:text-[16px] leading-[1.7] text-black placeholder:text-[#737373] focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* What are you looking for */}
      <section className="rounded-[10px] bg-white p-6 sm:p-10">
        <h2 className="text-[20px] sm:text-[22px] font-normal leading-[1.5] text-black">
          What are you looking for
        </h2>

        {filteredCategories.length === 0 ? (
          <p className="mt-8 text-[16px] text-[#737373]">
            Tidak ada kategori yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((cat) => (
              <Link key={cat.id} href={cat.href} className="group flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[16px] font-medium leading-[1.7] text-[#18A800] group-hover:underline">
                    {cat.title}
                  </h3>
                  <ArrowUpRightIcon className="h-6 w-6 shrink-0 text-[#18A800] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="text-[16px] font-normal leading-[1.7] text-black">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
