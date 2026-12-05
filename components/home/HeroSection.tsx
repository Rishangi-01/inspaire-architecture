
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Pagination,
} from "swiper/modules";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = siteContent.home.hero.slides;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative h-[680px] min-h-[600px] w-full overflow-hidden bg-[#382C26] sm:h-[750px] lg:h-screen lg:min-h-[700px]">

      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
          bulletClass: "hero-bullet",
          bulletActiveClass: "hero-bullet-active",
        }}
        onSlideChange={(swiper) =>
          setActiveIndex(swiper.realIndex)
        }
        className="absolute inset-0 h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full overflow-hidden">

              {/* BACKGROUND IMAGE */}
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 6,
                  ease: "linear",
                }}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#252422]/80 via-[#252422]/45 to-black/20" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* HERO CONTENT */}
      <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex w-full max-w-[1600px] items-center px-6 sm:px-10 lg:px-16 xl:px-20">

        <div className="pointer-events-auto w-full max-w-[720px]">

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.16,
                  },
                },
                exit: {
                  opacity: 0,
                  y: -20,
                  transition: { duration: 0.25 },
                },
              }}
            >

              {/* EYEBROW */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7 },
                  },
                }}
                className="mb-5 text-[11px] font-medium tracking-[4px] text-white sm:text-[13px]"
              >
                {slides[activeIndex].eyebrow}
              </motion.div>

              {/* HEADING */}
              <div className="mb-6">
                {slides[activeIndex].title.map((line, index) => (
                  <motion.h1
                    key={index}
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 45,
                        filter: "blur(8px)",
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className="font-[var(--font-oswald)] text-[48px] font-light uppercase leading-[1.12] tracking-[1px] text-white sm:text-[65px] md:text-[76px] lg:text-[86px] xl:text-[54px]"
                  >
                    {line}
                  </motion.h1>
                ))}
              </div>

              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7 },
                  },
                }}
                className="mb-6 flex max-w-[550px] items-start gap-5 sm:gap-7"
              >
                <span className="mt-[11px] h-[1px] w-10 shrink-0 bg-[#382C26] sm:w-12" />

                <p className="max-w-[460px] text-[13px] leading-[1.9] text-white/90 sm:text-[15px] md:text-[16px]">
                  {slides[activeIndex].description}
                </p>
              </motion.div>

              {/* EXPLORE BUTTON */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7 },
                  },
                }}
              >
                <Link
                  href={slides[activeIndex].href}
                  className="group inline-flex items-center gap-4 rounded-full border border-[#B69A7A] bg-[#B69A7A] px-8 py-[17px] text-[13px] font-medium text-white shadow-lg shadow-black/10 transition-all duration-500 hover:-translate-y-1 hover:bg-transparent hover:text-[#382C26] hover:shadow-xl sm:px-9 sm:py-[19px] sm:text-[14px]"
                >
                  {slides[activeIndex].button}

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.7}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>

            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* SLIDER PAGINATION */}
      <div className="hero-pagination absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center gap-[7px] sm:bottom-10" />

      {/* DECORATIVE BOTTOM LINE */}
      <div className="absolute bottom-0 left-0 z-10 h-[2px] w-full bg-white/10">
        <motion.div
          key={activeIndex}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          className="h-full bg-[]"
        />
      </div>

    </section>
  );
}
