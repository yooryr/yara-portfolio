
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
} from "lucide-react";
import type { ProjectMedia } from "@/data/project-media";

type Props = {
  media: ProjectMedia;
  title: string;
  color: string;
};

export default function ProjectGallery({
  media,
  title,
  color,
}: Props) {
  const [active, setActive] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const screenshots = media.screenshots;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (active !== null && !dialog.open) {
      dialog.showModal();
    } else if (active === null && dialog.open) {
      dialog.close();
    }
  }, [active]);

  useEffect(() => {
    if (active === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null
            ? null
            : (current + 1) % screenshots.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? null
            : (current - 1 + screenshots.length) %
              screenshots.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [active, screenshots.length]);

  if (!screenshots.length) return null;

  const isMobile = media.layout === "mobile";

  const navigate = (direction: number) => {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + screenshots.length) %
          screenshots.length
    );
  };

  return (
    <section className="border-t border-border py-10 md:py-14">

      {/* Gallery heading */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">
            Product gallery
          </p>

          <h2 className="section-heading">
            A closer look.
          </h2>
        </div>

        <p className="font-mono text-[10px] text-muted">
          {String(screenshots.length).padStart(2, "0")} SCREENS
        </p>
      </div>

      {/* Screenshot grid */}
      <div
        className={`grid gap-x-4 gap-y-6 ${
          isMobile
            ? "grid-cols-2 md:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {screenshots.map((screen, index) => (
          <motion.figure
            key={screen.src}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : (index % 4) * 0.07,
            }}
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Enlarge ${screen.caption}`}
              className={`group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-md p-4 ${
                isMobile
                  ? "aspect-[3/5]"
                  : "aspect-[4/3] md:p-6"
              }`}
              style={{ backgroundColor: color }}
            >
              <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none">
                <Image
                  src={screen.src}
                  alt={`${title} — ${screen.caption}`}
                  fill
                  unoptimized
                  sizes={
                    isMobile
                      ? "(max-width: 768px) 50vw, 250px"
                      : "(max-width: 768px) 100vw, 500px"
                  }
                  className="object-contain"
                />
              </div>

              <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#171717] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={13} />
              </span>
            </button>

            <figcaption className="mt-2 flex items-start gap-2 text-xs text-muted">
              <span className="font-mono text-[10px]">
                {String(index + 1).padStart(2, "0")}
              </span>

              {screen.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Fullscreen lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={`${title} screenshot viewer`}
        onClose={() => setActive(null)}
        onCancel={() => setActive(null)}
        className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none bg-[#111111] p-0 text-white backdrop:bg-black/90"
      >
        {active !== null && (
          <div className="flex h-full flex-col">

            {/* Viewer header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-sm font-medium">
                  {screenshots[active].caption}
                </p>

                <p className="mt-1 font-mono text-[10px] text-white/50">
                  {active + 1} / {screenshots.length}
                </p>
              </div>

              <button
                onClick={() => setActive(null)}
                aria-label="Close screenshot viewer"
                className="rounded-full border border-white/20 p-2.5 hover:bg-white/10"
              >
                <X size={19} />
              </button>
            </div>

            {/* Fullscreen image */}
            <div className="relative m-4 min-h-0 flex-1 md:m-8">
              <Image
                key={screenshots[active].src}
                src={screenshots[active].src}
                alt={screenshots[active].caption}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-5 border-t border-white/10 p-4">
              <button
                onClick={() => navigate(-1)}
                aria-label="Previous screenshot"
                className="rounded-full border border-white/20 p-3 hover:bg-white/10"
              >
                <ArrowLeft size={18} />
              </button>

              <span className="font-mono text-xs text-white/50">
                {active + 1} / {screenshots.length}
              </span>

              <button
                onClick={() => navigate(1)}
                aria-label="Next screenshot"
                className="rounded-full border border-white/20 p-3 hover:bg-white/10"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
