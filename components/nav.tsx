"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, User, X } from "lucide-react";
import { NAV_LEFT, NAV_RIGHT } from "@/lib/data";
import { Logo } from "@/components/logo";

function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative shrink-0 text-[13.5px] font-medium leading-none tracking-[0.01em] text-[#f6e9de]"
    >
      {children}
      <span className="absolute -bottom-[5px] left-0 h-px w-full origin-left scale-x-0 bg-[#e6c9b0] transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </a>
  );
}

function IconBtn({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
      className="grid size-[32px] place-items-center text-[#f6e9de]"
    >
      {children}
    </motion.button>
  );
}

function DesktopLinks() {
  return (
    <>
      <div className="flex items-center gap-[22px]">
        {NAV_LEFT.map((l) => (
          <NavLink key={l.label} href={l.href}>
            {l.label}
          </NavLink>
        ))}
      </div>

      <a
        href="#top"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-label="Hans & René home"
      >
        <Logo className="h-[46px]" />
      </a>

      <div className="flex items-center gap-[22px]">
        {NAV_RIGHT.map((l) => (
          <NavLink key={l.label} href={l.href}>
            {l.label}
          </NavLink>
        ))}
        <div className="ml-[2px] flex items-center">
          <IconBtn label="Search">
            <Search strokeWidth={1.6} className="size-[18px]" />
          </IconBtn>
          <IconBtn label="Account">
            <User strokeWidth={1.6} className="size-[18px]" />
          </IconBtn>
        </div>
      </div>
    </>
  );
}

function NavRow({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  return (
    <nav
      aria-label="Primary"
      className="relative mx-auto flex h-[56px] w-full max-w-[1180px] items-center justify-between px-[16px] lg:px-[24px]"
    >
      <div className="flex w-full items-center justify-between lg:hidden">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid size-[40px] place-items-center text-[#f6e9de]"
        >
          {open ? (
            <X strokeWidth={1.6} className="size-[20px]" />
          ) : (
            <Menu strokeWidth={1.6} className="size-[20px]" />
          )}
        </button>

        <a href="#top" aria-label="Hans & René home">
          <Logo className="h-[46px]" />
        </a>

        <div className="flex items-center">
          <IconBtn label="Search">
            <Search strokeWidth={1.6} className="size-[18px]" />
          </IconBtn>
          <IconBtn label="Account">
            <User strokeWidth={1.6} className="size-[18px]" />
          </IconBtn>
        </div>
      </div>

      <div className="hidden w-full items-center justify-between lg:flex">
        <DesktopLinks />
      </div>
    </nav>
  );
}

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -46, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-40 bg-nav"
      >
        <NavRow open={open} setOpen={setOpen} />
      </motion.header>

      <AnimatePresence>
        {stuck && (
          <motion.header
            key="sticky"
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            exit={{ y: -60 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-50 bg-nav/90 shadow-[0_0.6rem_1.6rem_rgba(40,20,10,0.25)] backdrop-blur-md"
          >
            <NavRow open={open} setOpen={setOpen} />
          </motion.header>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[56px] z-40 bg-nav/96 backdrop-blur-md lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: {
                  transition: { staggerChildren: 0.03, staggerDirection: -1 },
                },
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
              }}
              className="flex flex-col px-[32px] py-[28px]"
            >
              {[...NAV_LEFT, ...NAV_RIGHT].map((l) => (
                <motion.li
                  key={l.label}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-[12px] text-[18px] font-medium tracking-[0.01em] text-[#f6e9de]"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
