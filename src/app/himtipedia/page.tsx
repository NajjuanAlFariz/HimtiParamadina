import type { Metadata } from "next";
import { HimtipediaFooter } from "@/components/HimtipediaFooter";
import { HimtipediaHomeClient } from "@/components/HimtipediaHomeClient";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Himtipedia — HIMTI Paramadina",
  description: "Explore the world of HIMTI Paramadina.",
};

export default function HimtipediaPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] text-black">
      <Navbar theme="light" active="himtipedia" />
      <HimtipediaHomeClient />
      <HimtipediaFooter />
    </div>
  );
}
