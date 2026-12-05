
"use client";

import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import { siteContent } from "@/data";

export default function ContactMapSection() {
  const shouldReduceMotion = useReducedMotion();
  const content = siteContent.pages.contactMap;

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16">

      {/* ================= HEADER CONTENT ================= */}
      <div className="mx-auto flex max-w-[1600px] flex-col items-center pb-9 text-center sm:pb-11 lg:pb-12 px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* Small Label */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center justify-center gap-3"
        >
          <span className="relative h-[1px] w-6 bg-[#B69A7A]">
            <span className="absolute -right-0.5 -top-[3px] h-[7px] w-[7px] rounded-full bg-[#B69A7A]" />
          </span>

          <span className="text-[14px] font-medium tracking-wide text-[#7b827e]">
            {content.eyebrow}
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="text-[34px] font-bold leading-tight tracking-[-0.04em] text-[#222a26] sm:text-[42px] md:text-[46px] lg:text-[48px]"
        >
          {content.title}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mt-6 max-w-[590px] text-[14px] leading-[1.9] text-[#75675D] sm:text-[15px] md:text-[16px]"
        >
          {content.description}
        </motion.p>

      </div>

      {/* ================= GOOGLE MAP ================= */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 35, scale: 0.985 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative w-full overflow-hidden"
      >

        {/* Map */}
        <div className="relative h-[320px] w-full overflow-hidden sm:h-[400px] md:h-[450px] lg:h-[480px] xl:h-[500px]">

          <iframe
            title={content.mapTitle}
            src={content.mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
          />

        </div>

      </motion.div>

    </section>
  );
}
