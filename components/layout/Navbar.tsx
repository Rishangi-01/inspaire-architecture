
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { siteContent } from "@/data";

export default function Navbar() {
  const navItems = siteContent.shared.navigation.items as Array<{
    name: string;
    href: string;
    dropdown: Array<{ name: string; href: string }>;
  }>;
  const logo = siteContent.shared.logo;
  const navigation = siteContent.shared.navigation;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <nav className="relative border-b border-white/10 bg-[#382C26] backdrop-blur-md">
        {/* Background image and overlay */}
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
        />

        <div className="mx-auto flex h-[86px] max-w-[1600px] items-center justify-between lg:h-[94px] px-5 sm:px-8 lg:px-12 xl:px-12">

          {/* LOGO */}
          <Link
            href={logo.homeHref}
            className="relative z-10 flex shrink-0 items-center"
            aria-label={logo.homeAriaLabel}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={190}
              height={65}
              priority
              className="h-auto w-[200px] object-contain sm:w-[210px] lg:w-[220px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + index * 0.08,
                  duration: 0.5,
                }}
                className="group relative flex h-[94px] items-center"
              >
                <Link
                  href={item.href}
                  className="relative flex items-center gap-1.5 py-3 text-[14px] font-medium tracking-[1.5px] text-white/90 transition-colors duration-300 hover:text-[#d8b88b] xl:text-[15px]"
                >
                  {item.name}

                  {item.dropdown.length > 0 && (
                    <ChevronDown
                      size={13}
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  )}

                  {/* Hover underline */}
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#c6a47d] transition-all duration-300 group-hover:w-full" />
                </Link>

                {/* DESKTOP DROPDOWN */}
                {item.dropdown.length > 0 && (
                  <div className="invisible absolute left-0 top-[78px] w-[230px] translate-y-3 border-t-2 border-[#c6a47d] bg-[#292827] py-3 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.dropdown.map((subItem, index) => (
                      <Link
                        key={index}
                        href={subItem.href}
                        className="block px-5 py-3 text-[12px] tracking-[1px] text-white/75 transition-all duration-300 hover:bg-white/5 hover:pl-7 hover:text-[#d8b88b]"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}

            {/* CONTACT BUTTON */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              <Link
                href={navigation.contactHref}
                className="group relative inline-flex items-center justify-center overflow-hidden border border-[#c6a47d] px-7 py-3 text-[13px] font-medium tracking-[1.6px] text-white transition-all duration-500 hover:text-[#292827]"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#c6a47d] transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative z-10">{navigation.contactLabel}</span>
              </Link>
            </motion.div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? navigation.menuCloseLabel : navigation.menuOpenLabel}
            aria-expanded={mobileOpen}
            className="relative z-50 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#c6a47d] hover:text-[#c6a47d] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute left-0 top-full w-full overflow-hidden border-t border-white/10 bg-[#292827] shadow-2xl lg:hidden"
            >
              <div className="max-h-[calc(100vh-86px)] overflow-y-auto px-6 py-5 sm:px-10">

                {navItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="border-b border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 py-4 text-[13px] tracking-[1.8px] text-white/90 transition-colors hover:text-[#d8b88b]"
                      >
                        {item.name}
                      </Link>

                      {item.dropdown.length > 0 && (
                        <button
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === item.name
                                ? null
                                : item.name
                            )
                          }
                          aria-label={`${navigation.submenuTogglePrefix} ${item.name} ${navigation.submenuToggleSuffix}`}
                          aria-expanded={activeDropdown === item.name}
                          className="p-3 text-white/80 hover:text-[#d8b88b]"
                        >
                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${
                              activeDropdown === item.name
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {activeDropdown === item.name &&
                        item.dropdown.length > 0 && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3 pl-5">
                              {item.dropdown.map((subItem, index) => (
                                <Link
                                  key={index}
                                  href={subItem.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-3 text-[12px] tracking-wider text-[#382C26] transition-colors hover:text-[#d8b88b]"
                                >
                                  {navigation.mobileSubmenuPrefix}{subItem.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                {/* MOBILE CONTACT BUTTON */}
                <Link
                  href={navigation.mobileContactHref}
                  onClick={() => setMobileOpen(false)}
                  className="mt-6 flex w-full items-center justify-center border border-[#c6a47d] bg-[#c6a47d] px-6 py-4 text-[13px] tracking-[2px] text-[#292827] transition-all duration-300 hover:bg-transparent hover:text-[#d8b88b]"
                >
                  {navigation.mobileContactLabel}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
