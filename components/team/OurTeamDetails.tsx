"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { useState } from "react";
import { siteContent } from "@/data";

const ITEMS_PER_PAGE = 6;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function OurTeamDetails() {
  const team = siteContent.pages.team;
  const teamMembers = team.members;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(teamMembers.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentteamMembers = teamMembers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section
      id="team"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:gap-8"
        >
          {currentteamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              className="group relative w-full"
            >
              <div className="relative aspect-[1.05/1] w-full overflow-hidden bg-[#eef0ed]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

                <div className="pointer-events-none absolute inset-0 border border-black/[0.04] transition-all duration-500 group-hover:border-[#B69A7A]/50" />

                <Link
                  href={member.href}
                  aria-label={`${team.profileAriaPrefix} ${member.name}${team.profileAriaSuffix}`}
                  className="absolute right-7 top-7 z-10 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#B69A7A] text-white shadow-lg transition-all duration-500 hover:rotate-45 hover:bg-[#d5b58d] group-hover:scale-105 sm:right-8 sm:top-8"
                >
                  <ArrowUpRight size={23} strokeWidth={1.6} />
                </Link>
              </div>

              <div className="px-2 pt-5 text-center">
                <Link href={member.href}>
                  <h3 className="text-[18px] font-bold text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A]">
                    {member.name}
                  </h3>
                </Link>

                <p className="mt-2 text-[14px] text-[#555b59]">{member.role}</p>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.instagram}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaInstagram size={17} />
                  </a>

                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.twitter}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaXTwitter size={16} />
                  </a>

                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.facebook}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaFacebookF size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* PAGINATION */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-14">
          {/* PREVIOUS */}
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label={team.previousLabel}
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
                aria-label={`${team.goToPagePrefix} ${page}`}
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
            aria-label={team.nextLabel}
            className="flex h-11 w-11 items-center justify-center border border-[#dcded9] text-[#75675D] transition-all duration-300 hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dcded9] disabled:hover:bg-transparent disabled:hover:text-[#75675D]"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* PAGE INFO */}
        <p className="mt-5 text-center text-[11px] uppercase tracking-[2px] text-[#B69A7A]">
          {team.pageInfoPrefix} {startIndex + 1}{team.pageInfoRangeSeparator}
          {Math.min(startIndex + ITEMS_PER_PAGE, teamMembers.length)} {team.pageInfoOf}{" "}
          {teamMembers.length} {team.pageInfoSuffix}
        </p>
      </div>
    </section>
  );
}
