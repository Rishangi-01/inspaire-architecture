
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { siteContent } from "@/data";

const ITEMS_PER_PAGE = 3;

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ServiceSection() {
  const serviceContent = siteContent.pages.services;
  const services = serviceContent.items;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentServices = services.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* SERVICE CARDS */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {currentServices.map((service, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -7 }}
                className="group relative h-[510px] overflow-hidden bg-[#75675D] sm:h-[530px] lg:h-[510px] xl:h-[530px]"
              >
                <Link
                  href={service.href}
                  aria-label={`${serviceContent.exploreLabel} ${service.title}`}
                  className="absolute inset-0 z-20"
                />

                {/* BACKGROUND IMAGE */}
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/15 transition-all duration-700 group-hover:bg-black/25" />

                {/* BOTTOM GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5 transition-opacity duration-700 group-hover:from-black/90" />

                {/* TOP ARROW */}
                <div className="absolute right-7 top-7 z-10 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#B69A7A]/90 text-white shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:scale-110 group-hover:bg-[#B69A7A] sm:right-8 sm:top-8">
                  <ArrowUpRight size={21} strokeWidth={1.6} />
                </div>

                {/* CARD CONTENT */}
                <div className="absolute bottom-0 left-0 z-10 w-full p-6 sm:p-7">

                  <div className="mb-4 h-[2px] w-8 origin-left bg-[#B69A7A] transition-all duration-500 group-hover:w-16" />

                  <h3 className="mb-2 text-[16px] font-bold leading-snug text-white transition-transform duration-500 group-hover:-translate-y-1">
                    {service.title}
                  </h3>

                  <p className="max-w-[330px] text-[12px] leading-[1.8] text-white/90 sm:text-[13px]">
                    {service.description}
                  </p>

                  <div className="mt-4 flex -translate-y-2 items-center gap-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#382C26] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {serviceContent.exploreLabel}
                    <ArrowRight size={14} />
                  </div>
                </div>

                {/* BORDER HOVER */}
                <div className="pointer-events-none absolute inset-0 z-10 border border-white/0 transition-all duration-500 group-hover:border-white/40" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* PAGINATION */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-14">

          {/* PREVIOUS */}
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label={serviceContent.previousLabel}
            className="flex h-11 w-11 items-center justify-center border border-[#dcded9] text-[#75675D] transition-all duration-300 hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dcded9] disabled:hover:bg-transparent disabled:hover:text-[#75675D]"
          >
            <ChevronLeft size={19} />
          </button>

          {/* PAGE NUMBERS */}
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;

            return (
              <button
                key={index}
                onClick={() => changePage(page)}
                aria-label={`${serviceContent.goToPagePrefix} ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center text-[13px] font-semibold transition-all duration-300 ${
                  currentPage === page
                    ? "bg-[#B69A7A] text-white shadow-md"
                    : "border border-[#dcded9] text-[#75675D] hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white"
                }`}
              >
                {String(page).padStart(2, "0")}
              </button>
            );
          })}

          {/* NEXT */}
          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label={serviceContent.nextLabel}
            className="flex h-11 w-11 items-center justify-center border border-[#dcded9] text-[#75675D] transition-all duration-300 hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dcded9] disabled:hover:bg-transparent disabled:hover:text-[#75675D]"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* PAGE INFO */}
        <p className="mt-5 text-center text-[11px] uppercase tracking-[2px] text-[#B69A7A]">
          {serviceContent.pageInfoPrefix} {startIndex + 1}{serviceContent.pageInfoRangeSeparator}
          {Math.min(startIndex + ITEMS_PER_PAGE, services.length)} {serviceContent.pageInfoOf}{" "}
          {services.length} {serviceContent.pageInfoSuffix}
        </p>

      </div>
    </section>
  );
}
