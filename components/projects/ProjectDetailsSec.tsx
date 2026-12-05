
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiUser,
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";
import { siteContent } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectDetailsSec() {
  const shouldReduceMotion = useReducedMotion();
  const content = siteContent.pages.projectDetails;
  const projectDetails = content.details;
  const highlights = content.highlights;
  const galleryImages = content.galleryImages;
  const detailIcons = {
    calendar: FiCalendar,
    clock: FiClock,
    check: FiCheckCircle,
    user: FiUser,
    map: FiMapPin,
  };

  const reveal = {
    initial: shouldReduceMotion ? false : "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.12 },
    variants: fadeUp,
    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      ease: "easeOut" as const,
    },
  };

  return (
    <section className="relative w-full min-h-[70vh] overflow-x-clip bg-white py-8 sm:py-12 lg:py-16">

      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[30%_1fr] lg:gap-[30px]">

          
          <aside className="flex flex-col gap-7 lg:sticky lg:top-8 lg:self-start">

            {/* Project Information Card */}
            <motion.div
              {...reveal}
              className="border border-[#e7e9e7] bg-white p-4 transition-shadow duration-500 hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] sm:p-5"
            >
              <div className="space-y-5">

                {projectDetails.map((item, index) => {
                  const Icon = detailIcons[item.icon as keyof typeof detailIcons];

                  return (
                    <motion.div
                      key={index}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: shouldReduceMotion ? 0 : index * 0.08,
                      }}
                      className="group flex items-center gap-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8] text-[#B69A7A] transition-all duration-300 group-hover:bg-[#382C26] group-hover:text-white">
                        <Icon size={17} strokeWidth={1.6} />
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-[12px] font-medium leading-5 text-[#382C26]">
                          {item.label}
                        </h4>

                        <p className="text-[11px] leading-[1.6] text-[#382C26] transition-colors duration-300 group-hover:text-[#75675D]">
                          {item.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}

              </div>
            </motion.div>

            {/* Contact / Help Card */}
            <motion.div
              {...reveal}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="overflow-hidden border border-[#e7e9e7] bg-white transition-shadow duration-500 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
            >

              {/* Contact Image */}
              <div className="group relative h-[180px] overflow-hidden sm:h-[210px] lg:h-[145px] xl:h-[165px]">
                <Image
                  src={content.sidebarImage}
                  alt={content.sidebarImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover object-center transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-black/20" />
              </div>

              {/* Contact Content */}
              <div className="p-4 sm:p-5">

                <h3 className="text-[15px] font-bold text-[#26312c]">
                  {content.helpTitle}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.8] text-[#6f7772]">
                  {content.helpDescription}
                </p>

                <div className="mt-5 space-y-4">

                  {/* Phone */}
                  <a
                    href={content.phoneHref}
                    className="group flex items-center gap-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8] text-[#382C26] transition-all duration-300 group-hover:bg-[#382C26] group-hover:text-white">
                      <FiPhone size={15} />
                    </span>

                    <span className="text-[11px] text-[#75675D] transition-colors group-hover:text-[#382C26]">
                      {content.phoneLabel}
                    </span>
                  </a>

                  {/* Email */}
                  <a
                    href={content.emailHref}
                    className="group flex items-center gap-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8] text-[#382C26] transition-all duration-300 group-hover:bg-[#382C26] group-hover:text-white">
                      <FiMail size={15} />
                    </span>

                    <span className="break-all text-[11px] text-[#75675D] transition-colors group-hover:text-[#382C26]">
                      {content.emailLabel}
                    </span>
                  </a>

                </div>
              </div>
            </motion.div>

          </aside>

          {/* ======================================
              RIGHT MAIN CONTENT
          ====================================== */}
          <div className="min-w-0">

            {/* Project Banner */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative aspect-[2.8/1] min-h-[150px] w-full overflow-hidden sm:min-h-[200px] lg:aspect-[3.2/1]"
            >
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />

            </motion.div>

            {/* ======================================
                PROJECT INFORMATION
            ====================================== */}
            <motion.div
              {...reveal}
              className="mt-7 sm:mt-9"
            >

              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-[25px] font-bold tracking-[-0.035em] text-[#382C26] sm:text-[30px]">
                  {content.informationTitle}
                </h2>

                <span className="hidden h-[1px] flex-1 bg-[#e9ece9] sm:block" />
              </div>

              {content.informationParagraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-[12px] leading-[1.9] text-[#555e59] sm:text-[13px]" : "mt-3 text-[12px] leading-[1.9] text-[#555e59] sm:text-[13px]"}>
                  {paragraph}
                </p>
              ))}

            </motion.div>

            {/* ======================================
                DESIGN HIGHLIGHTS
            ====================================== */}
            <motion.div
              {...reveal}
              className="mt-8 sm:mt-10"
            >

              <h2 className="mb-3 text-[25px] font-bold tracking-[-0.035em] text-[#382C26] sm:text-[30px]">
                {content.highlightsTitle}
              </h2>

              <p className="text-[12px] leading-[1.9] text-[#555e59] sm:text-[13px]">
                {content.highlightsDescription}
              </p>

              {/* Highlights List */}
              <div className="mt-4 space-y-3">

                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.5,
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                    className="group flex items-start gap-2.5"
                  >
                    <FiCheckCircle
                      size={13}
                      className="mt-[3px] shrink-0 text-[#8c9690] transition-colors duration-300 group-hover:text-[#263b32]"
                    />

                    <p className="text-[11px] leading-[1.7] text-[#515a55] transition-colors duration-300 group-hover:text-[#263b32] sm:text-[12px]">
                      {item}
                    </p>
                  </motion.div>
                ))}

              </div>

            </motion.div>

            {/* ======================================
                PROJECT GALLERY
            ====================================== */}
            <motion.div
              {...reveal}
              className="mt-9 sm:mt-11"
            >

              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-[25px] font-bold tracking-[-0.035em] text-[#382C26] sm:text-[30px]">
                  {content.galleryTitle}
                </h2>

                <span className="h-[1px] flex-1 bg-[#e9ece9]" />

              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">

                {galleryImages.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: shouldReduceMotion ? 0 : index * 0.12,
                    }}
                    className="group relative aspect-[1/1.15] cursor-pointer overflow-hidden bg-[#f0f2ef]"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 18vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-500 group-hover:bg-black/30">
                      <span className="flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-white text-[#382C26] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <FiArrowUpRight size={18} />
                      </span>
                    </div>
                  </motion.div>
                ))}

              </div>

            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
