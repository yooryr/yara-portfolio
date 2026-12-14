
"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Security", href: "#security" },
];

const mobileLinks = [
  ...links,
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const handleNavigation = (
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  event.preventDefault();

  const target = document.getElementById(href.slice(1));

  if (!target) return;

  setIsOpen(false);

  window.setTimeout(() => {
    target.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", href);
  }, reduceMotion || !isOpen ? 0 : 350);
};

  // Close menu when Escape is pressed.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close mobile menu when switching to desktop.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (media.matches) setIsOpen(false);
    };

    media.addEventListener("change", handleResize);

    return () =>
      media.removeEventListener("change", handleResize);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className="fixed left-0 top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-xl"
    >
      <nav
        aria-label="Main navigation"
        className="site-container flex h-16 items-center justify-between"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(event) => handleNavigation(event, "#home")}
          className="text-2xl font-semibold tracking-tighter transition-opacity hover:opacity-70"
          aria-label="Yara Alrasheed homepage"
        >
          ya<span className="text-muted">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              onClick={(event) => handleNavigation(event, link.href)}
              className="group relative text-[13px] text-muted transition-colors hover:text-foreground"
            >
              {link.label}

              <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Contact and mobile menu */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(event) => handleNavigation(event, "#contact")}
            className="group flex items-center gap-1.5 rounded-full border border-foreground/80 px-4 py-2 text-xs transition-colors duration-300 hover:bg-foreground hover:text-background"
          >
            Let's talk

            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={
              isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent/20 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : -45,
                }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 45,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
              >
                {isOpen ? (
                  <X size={20} />
                ) : (
                  <Menu size={20} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile navigation panel */}
      <div id="mobile-navigation" className="md:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-border bg-background"
            >
              <nav
                aria-label="Mobile navigation"
                className="site-container max-h-[calc(100dvh-4rem)] overflow-y-auto pb-6 pt-5"
              >
                <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                  Navigation
                </p>

                {mobileLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
onClick={(event) => handleNavigation(event, link.href)}
                    initial={{
                      opacity: 0,
                      y: reduceMotion ? 0 : 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.25,
                      delay: reduceMotion ? 0 : index * 0.035,
                    }}
                    className="group flex items-center gap-4 border-b border-border py-3.5 transition-colors hover:text-muted"
                  >
                    <span className="font-mono text-[10px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-xl font-medium tracking-tight">
                      {link.label}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.a>
                ))}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <p className="text-xs text-muted">
                    Riyadh, Saudi Arabia
                  </p>

                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#78946B]" />
                    Available for work
                  </span>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
