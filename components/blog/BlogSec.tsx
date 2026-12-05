
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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

export default function BlogSec() {

    const [currentPage, setCurrentPage] = useState(1);
  const blogContent = siteContent.pages.blog;
  const blogs = blogContent.items;

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentBlogs = blogs.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section
      id="blog"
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
          className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-[30px]"
        >

          {currentBlogs.map((blog, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group min-w-0"
            >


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

                
                <div className="absolute inset-0 bg-black/0 transition-all duration-700 group-hover:bg-black/15" />

                
                <span className="absolute right-6 top-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#B69A7A] text-white shadow-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d5b58d] group-hover:shadow-xl sm:right-7 sm:top-7 sm:h-[54px] sm:w-[54px]">
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.6}
                  />
                </span>

              </Link>

              
              <div className="pt-5">


                <Link href={blog.href}>
                  <h3 className="max-w-[420px] text-[17px] font-bold leading-[1.55] text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A] sm:text-[18px]">
                    {blog.title}
                  </h3>
                </Link>

              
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

        {/* PAGINATION */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-14">

          {/* PREVIOUS */}
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label={blogContent.previousLabel}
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
                aria-label={`${blogContent.goToPagePrefix} ${page}`}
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
            aria-label={blogContent.nextLabel}
            className="flex h-11 w-11 items-center justify-center border border-[#dcded9] text-[#75675D] transition-all duration-300 hover:border-[#B69A7A] hover:bg-[#B69A7A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dcded9] disabled:hover:bg-transparent disabled:hover:text-[#75675D]"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* PAGE INFO */}
        <p className="mt-5 text-center text-[11px] uppercase tracking-[2px] text-[#B69A7A]">
          {blogContent.pageInfoPrefix} {startIndex + 1}{blogContent.pageInfoRangeSeparator}
          {Math.min(startIndex + ITEMS_PER_PAGE, blogs.length)} {blogContent.pageInfoOf}{" "}
          {blogs.length} {blogContent.pageInfoSuffix}
        </p>

      </div>
    </section>
  );
}
