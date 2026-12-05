"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  FiFacebook,
  FiLinkedin,
  FiInstagram,
  FiTwitter,
  FiArrowUpRight,
} from "react-icons/fi";
import { siteContent } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function BlogDetailsContent() {
  const shouldReduceMotion = useReducedMotion();
  const article = siteContent.pages.blogDetails;
  const socialIcons = {
    facebook: FiFacebook,
    linkedin: FiLinkedin,
    instagram: FiInstagram,
    twitter: FiTwitter,
  };

  const reveal = {
    initial: shouldReduceMotion ? false : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.15 },
    variants: fadeUp,
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      ease: "easeOut" as const,
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">
      
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative aspect-[2.8/1] min-h-[170px] w-full overflow-hidden bg-[#f1f2ef] sm:min-h-[230px] lg:min-h-[270px]"
        >
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
        </motion.div>

        {/* ==========================================
          ARTICLE CONTENT
      ========================================== */}
        <div className="px-0 pb-8 pt-5 sm:pt-6 px-5 sm:px-9 lg:px-12 xl:px-16">
          {/* Intro Paragraphs */}
          <motion.div {...reveal} className="space-y-3">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-[12px] leading-[1.85] text-[#382C26] sm:text-[13px]">{paragraph}</p>
            ))}
          </motion.div>

          {/* ==========================================
            QUOTE BOX
        ========================================== */}
          <motion.blockquote
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="group relative my-5 flex items-start gap-3 overflow-hidden bg-[#B69A7A] px-5 py-5 text-white transition-colors duration-500 hover:bg-[#75675D] sm:my-6 sm:gap-4 sm:px-7 sm:py-6"
          >
            {/* Decorative Quote */}
            <span className="shrink-0 font-serif text-[48px] font-bold leading-[0.9] text-[#382C26] transition-transform duration-500 group-hover:scale-110 sm:text-[58px]">
              {article.quoteMark}
            </span>

            <p className="pt-1 text-[11px] font-semibold leading-[1.8] text-white sm:text-[13px]">
              {article.quote}
            </p>

            <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-150" />
          </motion.blockquote>

          {/* Middle Paragraph */}
          <motion.p
            {...reveal}
            className="text-[12px] leading-[1.85] text-[#382C26] sm:text-[13px]"
          >
            {article.middleParagraph}
          </motion.p>

          {/* ==========================================
            ARTICLE HEADING
        ========================================== */}
          <motion.div {...reveal} className="mt-5 sm:mt-6">
            <h2 className="text-[23px] font-bold leading-[1.3] tracking-[-0.035em] text-[#382C26] sm:text-[27px] lg:text-[30px]">
              {article.heading}
            </h2>

            <p className="mt-3 text-[12px] leading-[1.85] text-[#382C26] sm:text-[13px]">
              {article.headingDescription}
            </p>
          </motion.div>

          {/* ==========================================
            ARTICLE BULLET POINTS
        ========================================== */}
          <div className="mt-4 space-y-2.5">
            {article.points.map((point, index) => (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
                className="group flex items-start gap-2.5"
              >
                <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#B69A7A] transition-transform duration-300 group-hover:scale-150" />

                <p className="text-[11px] leading-[1.8] text-[#382C26] transition-colors duration-300 group-hover:text-[#263b31] sm:text-[12px]">
                  <strong className="font-semibold text-[#382C26]">
                    {point.title}
                  </strong>{" "}
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Final Paragraph */}
          <motion.p
            {...reveal}
            className="mt-4 text-[12px] leading-[1.85] text-[#382C26] sm:text-[13px]"
          >
            {article.finalParagraph}
          </motion.p>

          {/* ==========================================
            TAGS & SOCIAL SHARING
        ========================================== */}
          <motion.div
            {...reveal}
            className="mt-6 flex flex-col gap-5 border-t border-[#e8eae8] pt-4 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[12px] font-semibold text-[#382C26]">
                {article.tagsLabel}
              </span>

              {article.tags.map((tag, index) => (
                <Link
                  key={index}
                  href={tag.href}
                  className="bg-[#B69A7A] px-3 py-1.5 text-[10px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#382C26] hover:shadow-md sm:text-[11px]"
                >
                  {tag.label}
                </Link>
              ))}
            </div>

            {/* Social Share */}
            <div className="flex items-center gap-2">
              {article.socialLinks.map((social, index) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${article.shareAriaPrefix} ${social.name}`}
                    whileHover={
                      shouldReduceMotion ? {} : { y: -4, scale: 1.08 }
                    }
                    whileTap={{ scale: 0.9 }}
                    className="flex h-[30px] w-[30px] items-center justify-center bg-[#B69A7A] text-white transition-colors duration-300 hover:bg-[#382C26]"
                  >
                    <Icon size={15} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
