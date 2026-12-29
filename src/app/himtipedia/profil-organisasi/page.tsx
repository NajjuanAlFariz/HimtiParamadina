import type { Metadata } from "next";
import { HimtipediaFooter } from "@/components/HimtipediaFooter";
import { Navbar } from "@/components/Navbar";
import { OrganizationProfileClient } from "@/components/OrganizationProfileClient";

export const metadata: Metadata = {
  title: "Profil Organisasi — Himtipedia",
  description: "Profil organisasi, visi, misi, dan struktur HIMTI Paramadina.",
};

export default function OrganizationProfilePage() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] text-black">
      <Navbar theme="light" active="himtipedia" />
      <OrganizationProfileClient />
      <HimtipediaFooter />
    </div>
  );
}
