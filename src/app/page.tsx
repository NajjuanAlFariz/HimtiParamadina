import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import {
  ARTICLES,
  FAQS,
  FEATURED_PROGRAMS,
  PARTNERS,
  UPCOMING_EVENTS,
} from "@/data/himti";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#121316] text-[#DDE5E9]">
      {/* Desktop Hero (lg+) — exact Compro / Desktop / Home */}
      <header id="about" className="hidden lg:block mx-auto w-full max-w-[1440px] px-[40px] pt-[30px]">
        <div className="relative h-[820px] xl:h-[900px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/assets/hero.jpg"
            alt="Tim HIMTI Paramadina Neocosmic"
            fill
            priority
            sizes="(min-width: 1440px) 1360px, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />

          <Navbar theme="dark" active="home" floating />

          <div className="absolute bottom-[50px] xl:bottom-[69px] left-[60px] z-10 flex flex-col items-start">
            <p className="text-[22px] font-normal leading-[1.5] text-white">
              # A Team Like No Other
            </p>
            <h1 className="mt-0 flex flex-col text-[80px] xl:text-[96px] font-normal leading-[1.3] tracking-normal">
              <span className="text-white">HIMTI</span>
              <span className="text-[#18A800]">NEOCOSMIC</span>
            </h1>
            <Link
              href="/himtipedia/profil-organisasi"
              className="mt-6 inline-flex h-[59px] items-center gap-2 rounded-[6px] bg-[#18A800] px-8 text-[16px] leading-[1.7] text-[#121316] transition-opacity hover:opacity-90"
            >
              <ArrowRightIcon className="h-6 w-6" />
              <span>learn more</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Hero (<lg) — exact Compro / Mobile / Home */}
      <header className="lg:hidden">
        <Navbar theme="dark" active="home" />
        <div className="px-5 pt-4">
          <h1 className="flex flex-wrap items-baseline gap-x-6 text-[36px] sm:text-[48px] font-normal leading-[1.3]">
            <span className="text-white">HIMTI</span>
            <span className="text-[#18A800]">NEOCOSMIC</span>
          </h1>
          <div className="relative mt-4 h-[220px] sm:h-[320px] w-full overflow-hidden rounded-[10px]">
            <Image
              src="/assets/hero.jpg"
              alt="Tim HIMTI Paramadina Neocosmic"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute bottom-[14px] left-[10px] sm:bottom-6 sm:left-6 z-10 flex flex-col items-start gap-2">
              <p className="text-[12px] sm:text-[16px] font-normal leading-[1.7] text-white">
                # A Team Like No Other
              </p>
              <Link
                href="/himtipedia/profil-organisasi"
                className="inline-flex h-[36px] sm:h-[44px] items-center justify-center rounded-[6px] bg-[#18A800] px-4 sm:px-6 text-[12px] sm:text-[14px] leading-[1.7] text-[#121316] transition-opacity hover:opacity-90"
              >
                learn more
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px]">
        {/* Upcoming Events */}
        <section id="events" className="px-5 pt-20 sm:pt-24 lg:px-[100px] lg:pt-[130px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[32px] sm:text-[40px] font-normal leading-[1.3] text-[#18A800]">
                Upcoming Events
              </h2>
              <p className="mt-4 lg:mt-6 text-[16px] leading-[1.7] text-[#6B7588]">
                Here are some events that will be held by HIMTI Paramadina in the near future
              </p>
            </div>
            <Link
              href="#programs"
              className="inline-flex shrink-0 items-center gap-1 text-[16px] leading-[1.7] text-[#18A800] transition-opacity hover:opacity-80"
            >
              <span>see all events</span>
              <ArrowUpRightIcon className="h-6 w-6" />
            </Link>
          </div>

          <div className="mt-10 lg:mt-[57px] grid grid-cols-1 gap-5 md:grid-cols-2">
            {UPCOMING_EVENTS.map((event) => (
              <Link
                key={event.id}
                href={event.href}
                className="group relative flex h-[280px] sm:h-[360px] lg:h-[400px] w-full overflow-hidden rounded-[10px] bg-white/[0.03]"
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,1) 100%)",
                  }}
                />
                <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-4 p-6 sm:p-10">
                  <h3 className="text-[18px] sm:text-[22px] font-normal leading-[1.5] text-[#18A800]">
                    {event.title}
                  </h3>
                  <span className="flex h-[48px] w-[48px] sm:h-[56px] sm:w-[56px] shrink-0 items-center justify-center rounded-[6px] bg-[#121316] text-[#18A800] transition-colors group-hover:bg-[#18A800] group-hover:text-[#121316]">
                    <ArrowUpRightIcon className="h-6 w-6" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Read Our Articles */}
        <section id="articles" className="px-5 pt-24 lg:px-[100px] lg:pt-[120px]">
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[32px] sm:text-[40px] font-normal leading-[1.3] text-[#18A800]">
              Read Our Articles
            </h2>
            <p className="mt-4 lg:mt-6 text-[16px] leading-[1.7] text-[#6B7588]">
              These articles is managed by the Research and Technology Department of HIMTI
              Paramadina. Contains the latest information and technology, including hot technology
              issues
            </p>
          </div>

          <div className="mt-12 lg:mt-[60px] grid grid-cols-1 md:grid-cols-2 border-t border-[#3A3A3C]">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex gap-5 sm:gap-[25px] border-b border-[#3A3A3C] py-6 md:pr-5"
              >
                <div className="flex h-[120px] w-[120px] sm:h-[190px] sm:w-[190px] shrink-0 items-center justify-center bg-white/[0.03]">
                  <Image
                    src="/assets/blog.png"
                    alt="Blog thumbnail"
                    width={64}
                    height={64}
                    className="h-[44px] w-[44px] sm:h-[64px] sm:w-[64px] object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between py-0.5">
                  <div>
                    <h3 className="text-[18px] sm:text-[22px] font-normal leading-[1.5] text-[#DDE5E9]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-[14px] sm:text-[16px] leading-[1.5] text-[#797979]">
                      {article.meta}
                    </p>
                  </div>
                  <Link
                    href={article.href}
                    className="mt-4 inline-flex items-center gap-1 text-[15px] sm:text-[16px] leading-[1.7] text-[#18A800] transition-opacity hover:opacity-80"
                  >
                    <span>Read more</span>
                    <ArrowUpRightIcon className="h-6 w-6" />
                  </Link>
                </div>
              </article>
            ))}

            {/* 6th slot: see all articles */}
            <Link
              href="/himtipedia"
              className="group flex min-h-[168px] sm:min-h-[238px] flex-col items-center justify-center border-b border-[#3A3A3C] py-6 text-center transition-colors hover:bg-white/[0.02]"
            >
              <span className="text-[22px] font-normal leading-[1.5] text-[#18A800] group-hover:underline">
                see all articles
              </span>
              <span className="mt-2 text-[16px] leading-[1.5] text-[#797979]">
                read more articles
              </span>
            </Link>
          </div>
        </section>

        {/* Featured Programs */}
        <section id="programs" className="px-5 pt-24 lg:px-[100px] lg:pt-[120px]">
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[32px] sm:text-[40px] font-normal leading-[1.3] text-[#18A800]">
              Featured Programs
            </h2>
            <p className="mt-4 lg:mt-6 text-[16px] leading-[1.7] text-[#6B7588]">
              HIMTI has several work program agendas (proker) every year. This our flagship program
              involves students, lecturers, alumni, and other related parties
            </p>
          </div>

          <div className="mt-12 lg:mt-[60px] flex flex-col gap-5 lg:gap-6">
            {FEATURED_PROGRAMS.map((program) => (
              <Link
                key={program.id}
                href={program.href}
                className="group flex min-h-[80px] sm:h-[100px] w-full items-center justify-between gap-4 rounded-[10px] bg-white/[0.03] px-5 sm:px-6 transition-colors hover:bg-white/[0.06]"
              >
                <span className="text-[20px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.3] text-[#DDE5E9]">
                  {program.title}
                </span>
                <ArrowUpRightIcon className="h-8 w-8 sm:h-[52px] sm:w-[52px] shrink-0 text-[#18A800] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}

            <Link
              href="/himtipedia"
              className="group flex min-h-[80px] sm:h-[100px] w-full items-center justify-between gap-4 rounded-[10px] bg-[#18A800] px-5 sm:px-6 transition-opacity hover:opacity-90"
            >
              <span className="text-[20px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.3] text-[#DDE5E9]">
                Explore our programs
              </span>
              <ArrowUpRightIcon className="h-8 w-8 sm:h-[52px] sm:w-[52px] shrink-0 text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </section>

        {/* In cooperation with */}
        <section className="px-5 pt-24 lg:px-[100px] lg:pt-[120px]">
          <p className="text-[20px] sm:text-[22px] font-normal leading-[1.5] text-[#3A3A3C]">
            in cooperation with
          </p>
          <div className="mt-10 lg:mt-[60px] grid grid-cols-2 gap-5 lg:grid-cols-4">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="flex h-[150px] sm:h-[200px] items-center justify-center rounded-[10px] bg-white/[0.03] p-6"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  className="max-h-[120px] sm:max-h-[150px] w-auto object-contain opacity-90"
                />
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="px-5 pt-24 pb-20 lg:px-[100px] lg:pt-[120px] lg:pb-[120px]">
          <h2 className="mx-auto max-w-[610px] text-center text-[30px] sm:text-[40px] font-normal leading-[1.3] text-[#18A800]">
            Have Questions About HIMTI? We Have Answer!
          </h2>

          <div className="mt-12 lg:mt-[60px] flex flex-col">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="grid grid-cols-1 gap-4 border-b border-[#3A3A3C] py-8 md:grid-cols-2 md:gap-5 lg:py-[40px]"
              >
                <h3 className="text-[18px] sm:text-[20px] font-bold leading-[1.3] text-[#DDE5E9]">
                  {faq.question}
                </h3>
                <p className="text-[15px] sm:text-[16px] font-normal leading-[1.7] text-[#8F90A6]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
