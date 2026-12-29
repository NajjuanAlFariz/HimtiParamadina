import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Events", href: "/#events" },
  { label: "Articles", href: "/#articles" },
  { label: "Programs", href: "/#programs" },
  { label: "FAQs", href: "/#faqs" },
];

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] px-5 pb-10 lg:px-[40px]">
      <div className="flex min-h-[340px] lg:min-h-[400px] flex-col justify-between gap-12 rounded-[10px] bg-white/[0.03] p-8 md:flex-row md:p-[60px]">
        <div className="flex flex-col gap-10 sm:flex-row sm:gap-[60px] lg:gap-[20px]">
          <div className="w-full sm:w-[190px]">
            <h3 className="text-[16px] font-bold leading-[1.3] text-white">MENU</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[16px] leading-[1.7] text-white transition-colors hover:text-[#18A800]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full sm:w-[190px]">
            <h3 className="text-[16px] font-bold leading-[1.3] text-white">OUR CAMP</h3>
            <p className="mt-6 text-[16px] leading-[1.7] text-white">
              Jl. Raya Mabes Hankam No.Kav 9, Setu, Kec. Cipayung, Kota Jakarta Timur, Daerah Khusus
              Ibukota Jakarta 16680
            </p>
          </div>
        </div>

        <div className="flex items-start justify-start md:justify-end">
          <Image
            src="/assets/logo-himti-footer.svg"
            alt="HIMTI Paramadina"
            width={320}
            height={144}
            className="h-auto w-[220px] lg:w-[320px]"
          />
        </div>
      </div>
    </footer>
  );
}
