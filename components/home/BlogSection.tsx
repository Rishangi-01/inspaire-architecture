
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data";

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
    y: 35,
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

export default function BlogSection() {
  const blogContent = siteContent.home.blog;
  return (
    <section
      id="blog"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* ================================= */}
        {/* SECTION HEADER */}
        {/* ================================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end"
        >
          <div>

            {/* SECTION LABEL */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#B69A7A]" />

              <ArrowRight
                size={15}
                className="text-[#B69A7A]"
              />

              <span className="text-[14px] font-medium text-[#B69A7A]">
                {blogContent.eyebrow}
              </span>
            </div>

            {/* HEADING */}
            <h2 className="max-w-[650px] text-[34px] font-bold leading-[1.2] tracking-[-1px] text-[#382C26] sm:text-[42px] lg:text-[46px]">
              {blogContent.titleFirst}{" "}
              <span className="text-[#B69A7A]">
                {blogContent.titleHighlight}
              </span>
            </h2>

          </div>

          {/* VIEW ALL BLOG BUTTON */}
          <Link
            href={blogContent.href}
            className="group inline-flex h-[50px] w-fit shrink-0 items-center justify-center gap-4 bg-[#B69A7A] px-6 text-[14px] font-semibold text-white transition-all duration-500 hover:-translate-y-1 hover:bg-[#382C26] hover:shadow-xl"
          >
            {blogContent.button}

            <ArrowRight
              size={19}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>

        </motion.div>

        {/* ================================= */}
        {/* BLOG CARDS */}
        {/* ================================= */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-[30px]"
        >

          {blogContent.items.map((blog, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group min-w-0"
            >

              {/* ================================= */}
              {/* BLOG IMAGE */}
              {/* ================================= */}

              <Link
                href={blog.href}
                aria-label={`${blogContent.readAriaPrefix} ${blog.title}`}
                className="relative block aspect-[1.18/1] w-full overflow-hidden bg-[#f0f1ef]"
              >

                <Image
                  src={blog.image}
                  alt={blog.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-black/0 transition-all duration-700 group-hover:bg-black/15" />

                {/* HOVER ARROW */}
                <span className="absolute right-6 top-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#B69A7A] text-white shadow-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d5b58d] group-hover:shadow-xl sm:right-7 sm:top-7 sm:h-[54px] sm:w-[54px]">
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.6}
                  />
                </span>

              </Link>

              {/* ================================= */}
              {/* BLOG CONTENT */}
              {/* ================================= */}

              <div className="pt-5">

                {/* BLOG TITLE */}
                <Link href={blog.href}>
                  <h3 className="max-w-[420px] text-[17px] font-bold leading-[1.55] text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A] sm:text-[18px]">
                    {blog.title}
                  </h3>
                </Link>

                {/* READ MORE */}
                <Link
                  href={blog.href}
                  className="group/read mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-[#382C26] transition-colors duration-300 hover:text-[#B69A7A]"
                >
                  {blogContent.readMoreLabel}

                  <ArrowRight
                    size={19}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover/read:translate-x-2"
                  />
                </Link>

              </div>

            </motion.article>
          ))}

        </motion.div>

      </div>
    </section>
  );
}
