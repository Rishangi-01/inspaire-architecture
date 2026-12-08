"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  FiDollarSign,
  FiUsers,
  FiArrowUpRight,
} from "react-icons/fi";
import { siteContent } from "@/data";

const featureIcons = { dollar: FiDollarSign, arrow: FiArrowUpRight, users: FiUsers };

export default function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();
  const features = siteContent.pages.aboutUs.features;

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-12 lg:py-16 w-full">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-7 lg:gap-12">

          {features.map((feature, index) => {
            const Icon = featureIcons[feature.icon as keyof typeof featureIcons];

            return (
              <motion.div
                key={index}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 35 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.7,
                  delay: shouldReduceMotion ? 0 : index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex items-start gap-4 sm:gap-5"
              >
                {/* Icon Circle */}
                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: 1.1,
                          rotate: -6,
                        }
                  }
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5F0E8] text-[#B69A7A] transition-all duration-500 group-hover:bg-[#382C26] group-hover:text-white sm:h-[62px] sm:w-[62px]"
                >
                  {/* Icon Background Hover Effect */}
                  <span className="absolute inset-0 scale-0 rounded-full bg-[#382C26] transition-transform duration-500 group-hover:scale-100" />

                  <Icon
                    size={25}
                    strokeWidth={1.25}
                    className="relative z-10 transition-transform duration-500 group-hover:scale-110"
                  />
                </motion.div>

                {/* Content */}
                <div className="min-w-0 flex-1 pt-0">

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[18px] font-bold leading-tight tracking-[-0.02em] text-[#B69A7A] transition-colors duration-300 group-hover:text-[#382C26] sm:text-[19px]">
                      {feature.title}
                    </h3>

                    {/* Hover Arrow */}
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="hidden text-[#382C26] transition-all duration-300 group-hover:block"
                    >
                      <FiArrowUpRight size={19} />
                    </motion.span>
                  </div>

                  <p className="mt-2.5 max-w-[390px] text-[14px] leading-[1.85] text-[#424a47] sm:text-[15px]">
                    {feature.description}
                  </p>

                  {/* Bottom Hover Line */}
                  <div className="mt-4 h-[2px] w-0 bg-[#382C26] transition-all duration-500 group-hover:w-12" />
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Small Decorative Dot */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-5 hidden md:flex md:pl-[49px]"
        >
          <span className="h-[9px] w-[9px] rounded-full bg-[#B69A7A]" />
        </motion.div>

      </div>
    </section>
  );
}