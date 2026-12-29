import type { Metadata } from "next";
import { HimtipediaFooter } from "@/components/HimtipediaFooter";
import { ManagementClient } from "@/components/ManagementClient";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Kepengurusan — Himtipedia",
  description: "Daftar pengurus HIMTI Paramadina.",
};

export default function ManagementPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] text-black">
      <Navbar theme="light" active="himtipedia" />
      <ManagementClient />
      <HimtipediaFooter />
    </div>
  );
}
