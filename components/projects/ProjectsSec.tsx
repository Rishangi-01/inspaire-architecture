"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import { useState } from "react";
import { siteContent } from "@/data";

const ITEMS_PER_PAGE = 6;

export default function ProjectsSec() {
  const projectContent = siteContent.pages.projects;
  const projects = projectContent.items;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentprojects = projects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-[#382C26] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#B69A7A]" />

              <ArrowRight size={15} className="text-[#B69A7A]" />

              <span className="text-[13px] font-medium tracking-wide text-[#B69A7A]">
                {projectContent.eyebrow}
              </span>
            </div>

            <h2 className="max-w-[600px] text-[34px] font-bold leading-[1.2] tracking-[-1px] text-white sm:text-[42px] lg:text-[46px]">
              {projectContent.titleFirst}{" "}
              <span className="text-[#B69A7A]">{projectContent.titleHighlight}</span>
            </h2>
          </motion.div>

          {/* SMALL DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-[340px] text-[13px] leading-7 text-[#382C26] sm:text-[14px]"
          >
            {projectContent.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {currentprojects.map((project, index) => (
              <div key={index} className="h-auto">
                <Link
                  href={project.href}
                  className="group relative block h-[390px] overflow-hidden rounded-[20px] bg-[#382C26] sm:h-[440px] lg:h-[450px]"
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5 opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

                  <div className="absolute inset-0 rounded-[20px] border border-white/10 transition-all duration-500 group-hover:border-[#B69A7A]/60" />

                  <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6">
                    <h3 className="mb-5 font-[var(--font-oswald)] text-[19px] font-medium uppercase tracking-[1.3px] text-white sm:text-[20px] lg:text-[21px]">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-2 text-[13px] text-white/65 transition-colors duration-300 group-hover:text-[#B69A7A]">
                      <MapPin size={15} strokeWidth={1.7} />
                      {project.location}
                    </div>

                    <div className="mt-4 h-[1px] w-0 bg-[#B69A7A] transition-all duration-700 group-hover:w-full" />
                  </div>

                  <div className="absolute bottom-5 right-5 z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#B69A7A] text-white shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#382C26] sm:bottom-6 sm:right-6">
                    <ArrowUpRight size={23} strokeWidth={1.5} />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

        {/* PAGINATION */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-14">
          {/* PREVIOUS */}
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label={projectContent.previousLabel}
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
                aria-label={`${projectContent.goToPagePrefix} ${page}`}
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
            aria-label={projectContent.nextLabel}
            className="flex h-11 w-11 items-center justify-center border border-[#dcded9] text-[#75675D] transition-all duration-300 hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dcded9] disabled:hover:bg-transparent disabled:hover:text-[#75675D]"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* PAGE INFO */}
        <p className="mt-5 text-center text-[11px] uppercase tracking-[2px] text-[#B69A7A]">
          {projectContent.pageInfoPrefix} {startIndex + 1}{projectContent.pageInfoRangeSeparator}
          {Math.min(startIndex + ITEMS_PER_PAGE, projects.length)} {projectContent.pageInfoOf}{" "}
          {projects.length} {projectContent.pageInfoSuffix}
        </p>
      </div>
    </section>
  );
}
