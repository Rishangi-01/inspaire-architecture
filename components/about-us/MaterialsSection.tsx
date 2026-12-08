
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import { siteContent } from "@/data";

export default function MaterialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const materials = siteContent.pages.aboutUs.materials;

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-12 lg:py-16 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-[30px]">

          {/* ================= LEFT COLUMN ================= */}
          <div className="flex min-w-0 flex-col">

            {/* Top Image */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="group relative h-[220px] overflow-hidden sm:h-[260px] lg:h-[260px]"
            >
              <Image
                src={materials.image}
                alt={materials.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="relative flex flex-1 flex-col justify-center overflow-hidden py-12 sm:py-14 lg:py-[75px]"
            >

              {/* Subtle Background Texture */}
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-[0.055]"
                style={{
                  backgroundImage: `url('${materials.backgroundTexture}')`,
                }}
              />

              {/* Small Label */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#B69A7A]" />

                <span className="text-[13px] font-medium tracking-wide text-[#747d78] sm:text-sm">
                  {materials.label}
                </span>
              </div>

              {/* Heading */}
              <h2 className="max-w-[620px] text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#382C26] sm:text-[38px] lg:text-[42px] xl:text-[44px]">
                {materials.titleFirst}{" "}
                <span className="text-[#B69A7A]">
                  {materials.titleHighlight}
                </span>
              </h2>

              {/* Description */}
              <p className="mt-6 max-w-[620px] text-[14px] leading-[1.9] text-[#424b46] sm:text-[15px]">
                {materials.description}
              </p>

              {/* Optional CTA */}
              <Link
                href={materials.href}
                className="group mt-7 inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#382C26]"
              >
                <span className="relative">
                  {materials.button}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#382C26] transition-all duration-300 group-hover:w-full" />
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce2de] transition-all duration-300 group-hover:border-[#382C26] group-hover:bg-[#382C26] group-hover:text-white">
                  <FiArrowRight className="transition-transform duration-300 group-hover:-rotate-45" />
                </span>
              </Link>

            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-0 lg:h-full lg:self-stretch"
          >

            <Image
              src={materials.sideImage}
              alt={materials.sideImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
            />

            {/* Subtle Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Decorative Corner */}
            <div className="pointer-events-none absolute inset-5 border border-white/0 transition-all duration-700 group-hover:border-white/30 sm:inset-7" />

          </motion.div>

        </div>
      </div>
    </section>
  );
}
