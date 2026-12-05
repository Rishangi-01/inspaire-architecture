
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { Fragment } from "react";
import { siteContent } from "@/data";

export default function ServiceDetailsHero() {
  const shouldReduceMotion = useReducedMotion();
  const hero = siteContent.pages.heroes.servicesDetail;
  const pageHero = siteContent.shared.pageHero;

  return (
    <section className="relative isolate flex min-h-[300px] w-full items-center justify-center overflow-hidden bg-[#17201e] sm:min-h-[350px] lg:min-h-[465px]">

      {/* Background Image */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={pageHero.image}
          alt={pageHero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/45" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/35 via-black/20 to-black/35" />

      {/* Bottom Overlay */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-black/30 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full px-5 py-20 text-center sm:px-8 lg:py-24">

        {/* Heading */}
        <motion.h1
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 35, filter: "blur(8px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="text-5xl font-semibold text-white sm:text-6xl md:text-7xl lg:text-[60px]"
        >
            {hero.title}
        </motion.h1>

        {/* Breadcrumb */}
        <motion.nav
          aria-label={pageHero.breadcrumbAriaLabel}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: 0.45,
            ease: "easeOut",
          }}
          className="mt-3 flex items-center justify-center gap-2.5 text-base font-medium sm:mt-4 sm:text-lg"
        >
          <Link
            href={pageHero.homeHref}
            className="group inline-flex items-center gap-1.5 text-white/85 transition-colors duration-300 hover:text-[#c4d1c8]"
          >
            <FiHome
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
            <span>{pageHero.homeLabel}</span>
          </Link>

          <FiChevronRight
            size={17}
            className="text-white/65"
          />

          {hero.breadcrumb.map((label, index) => (
            <Fragment key={index}>
              {index > 0 && <FiChevronRight size={17} className="text-white/65" />}
              <span aria-current="page" className="cursor-default text-white">{label}</span>
            </Fragment>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
