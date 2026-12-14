
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  projectId: string;
  title: string;
  category: string;
  color: string;
  textColor: string;
};

const covers: Record<string, string[]> = {
  loven: [
    "/images/projects/loven/onboarding.webp",
    "/images/projects/loven/discovery.webp",
    "/images/projects/loven/cart.webp",
  ],
  leen: [
    "/images/projects/leen/practice.webp",
    "/images/projects/leen/map.webp",
    "/images/projects/leen/avatar.webp",
  ],
  "blood-link": [
  "/images/projects/blood-link/homepage.webp",
  "/images/projects/blood-link/admin-dashboard.webp",
  "/images/projects/blood-link/hospital-dashboard.webp",
],
chiqly: [
  "/images/projects/chiqly/refine.webp",
  "/images/projects/chiqly/recommendations.webp",
  "/images/projects/chiqly/arabic.webp",
],
bitto: [
  "/images/projects/bitto/diary.webp",
  "/images/projects/bitto/explore.webp",
  "/images/projects/bitto/profile.webp",
],
};

export default function ProjectCover({
  projectId,
  title,
  category,
  color,
  textColor,
}: Props) {
  const reduceMotion = useReducedMotion();
  const images = covers[projectId];

  if (!images) {
    return (
      <div
        className="@container flex h-full w-full flex-col items-center justify-center text-center px-5"
        style={{ backgroundColor: color, color: textColor }}
      >
        <h3 className="text-[clamp(1.5rem,8cqw,2.8rem)] font-medium tracking-tighter">
          {title}
        </h3>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest">
          {category}
        </p>
      </div>
    );
  }

  // BLOOD LINK — desktop browser presentation
  if (projectId === "blood-link") {
    return (
      <div
        className="@container relative h-full w-full overflow-hidden"
        style={{ backgroundColor: color }}
      >
        {/* Blood Link branding */}
<div className="absolute right-3 top-3 z-30">
  <Image
    src="/images/projects/blood-link/logo.png"
    alt="Blood Link — Donate Blood, Save Lives"
    width={100}
    height={100}
    unoptimized
    className="h-12 w-12 object-contain mix-blend-multiply"
  />
</div>

        {images.map((image, index) => {
          const main = index === 0;

          return (
            <motion.div
              key={image}
              whileHover={
                reduceMotion ? undefined : { y: -10 }
              }
              transition={{ duration: 0.4 }}
              className={`absolute overflow-hidden rounded-lg border border-black/10 bg-white shadow-2xl ${
                main
                  ? "z-20 w-[76%]"
                  : "z-10 w-[54%]"
              }`}
              style={{
                left: main
                  ? "12%"
                  : index === 1
                  ? "-5%"
                  : "45%",
                top: main ? "25%" : "48%",
                rotate: main
                  ? 0
                  : index === 1
                  ? -8
                  : 8,
              }}
            >
              {/* Browser toolbar */}
              <div className="flex h-4 items-center gap-1 bg-[#F4F4F4] px-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF605C]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD44]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#00CA4E]" />

                <div className="mx-auto h-2 w-[45%] rounded bg-white" />
              </div>

              {/* Website screenshot */}
              <div className="relative aspect-[2.07/1]">
                <Image
                  src={image}
                  alt={`Blood Link interface ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 82vw, 600px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  // LEEN — landscape iPad presentation
  if (projectId === "leen") {
    return (
      <div
        className="@container relative h-full w-full overflow-hidden"
        style={{ backgroundColor: color }}
      >
        {/* App icon */}
        <div className="absolute right-3 top-3 z-30">
          <Image
            src="/images/projects/leen/logo.webp"
            alt="LEEN app icon"
            width={56}
            height={56}
            unoptimized
            className="h-10 w-10 rounded-lg shadow-md"
          />
        </div>

        {/* Tablet mockups */}
        {images.map((image, index) => {
          const center = index === 1;

          return (
            <motion.div
              key={image}
              whileHover={
                reduceMotion ? undefined : { y: -10 }
              }
              transition={{ duration: 0.4 }}
              className={`absolute aspect-[4/3] overflow-hidden rounded-xl border-[3px] border-[#20202A] bg-[#20202A] shadow-2xl ${
                center
                  ? "z-20 w-[60%]"
                  : "z-10 w-[44%]"
              }`}
              style={{
                left:
                  index === 0
                    ? "-3%"
                    : center
                    ? "20%"
                    : "55%",
                top: center ? "24%" : "15%",
                rotate:
                  index === 0
                    ? -12
                    : index === 2
                    ? 12
                    : 0,
              }}
            >
              <Image
                src={image}
                alt={`LEEN gameplay screenshot ${index + 1}`}
                fill
                unoptimized
                sizes="(max-width: 768px) 65vw, 400px"
                className="object-contain"
              />
            </motion.div>
          );
        })}
      </div>
    );
  }


  // BITTO — gaming editorial presentation
  if (projectId === "bitto") {
    return (
      <div className="@container relative h-full w-full overflow-hidden bg-[#17191B]">

        {/* Ambient background glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 78% 45%, rgba(203, 246, 90, 0.15), transparent 60%)",
          }}
        />

        {/* Decorative orbit */}
        <div className="absolute -right-[15%] top-[15%] h-[75%] w-[75%] -rotate-12 rounded-[100%] border border-[#CBF65A]/10" />

        {/* Editorial branding */}
        <div className="absolute left-[7%] top-[30%] z-20 w-[40%]">

          <motion.h3
            initial={false}
            whileHover={
              reduceMotion ? undefined : { x: 4 }
            }
            className="text-[clamp(1.5rem,10cqw,3rem)] font-black leading-none tracking-[-0.08em] text-[#F5F2E8]"
          >
            bitto<span className="ml-1 text-[#CBF65A]">✦</span>
          </motion.h3>

          <p className="mt-2 font-mono text-[clamp(7px,2cqw,10px)] uppercase tracking-[0.12em] text-[#CBF65A]">
            Play · Log · Connect
          </p>

          <p className="mt-3 text-[clamp(9px,2.5cqw,13px)] leading-relaxed text-[#A1A1A1]">
            Your gaming journey.
            <br />
            All in one place.
          </p>

          <div className="mt-3 flex gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#CBF65A]" />
            <span className="h-2 w-2 rounded-sm bg-[#7BA8F5]" />
            <span className="h-2 w-2 rounded-sm bg-[#FFBF69]" />
          </div>
        </div>

        {/* Secondary screen */}
        <motion.div
          initial={false}
          whileHover={
            reduceMotion
              ? undefined
              : { y: -10, rotate: 8 }
          }
          transition={{ duration: 0.4 }}
          className="absolute left-[77%] top-[24%] z-10 aspect-[13/20] w-[30%] overflow-hidden rounded-[1.2rem] border-[3px] border-[#424649] bg-[#121415] shadow-2xl"
          style={{ rotate: 12 }}
        >
          <Image
            src="/images/projects/bitto/diary.webp"
            alt="Bitto personal gaming diary"
            fill
            unoptimized
            sizes="35vw"
            className="object-contain"
          />
        </motion.div>

        {/* Main Explore screen */}
        <motion.div
          initial={false}
          whileHover={
            reduceMotion
              ? undefined
              : { y: -12, rotate: -3 }
          }
          transition={{ duration: 0.4 }}
          className="absolute left-[49%] top-[15%] z-20 aspect-[13/20] w-[35%] overflow-hidden rounded-[1.4rem] border-[4px] border-[#424649] bg-[#121415] shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          style={{ rotate: -7 }}
        >
          <Image
            src="/images/projects/bitto/explore.webp"
            alt="Bitto game discovery interface"
            fill
            unoptimized
            sizes="40vw"
            className="object-contain"
          />
        </motion.div>

        {/* Small editorial label */}
        <div className="absolute bottom-[7%] left-[7%] font-mono text-[clamp(7px,2cqw,10px)] uppercase tracking-[0.12em] text-[#999]">
          Games / People / Stories
        </div>
      </div>
    );
  }

  // LOVEN & CHIQLY — mobile phone presentation
  return (
    <div
      className="@container relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: color }}
    >
      {/* LOVEN branding */}
      {projectId === "loven" && (
        <div className="absolute right-3 top-3 z-30 flex items-center gap-1">
          <Image
            src="/images/projects/loven/logo.webp"
            alt="LOVEN logo"
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 object-contain"
          />

          <span
            className="pr-1 text-[clamp(12px,3.5cqw,18px)] font-medium tracking-[0.12em]"
            style={{ color: textColor }}
          >
            LOVEN
          </span>
        </div>
      )}

      {/* CHIQLY branding */}
      {projectId === "chiqly" && (
        <div className="absolute right-3 top-3 z-30">
          <span
            className="font-serif text-[clamp(12px,3.5cqw,18px)] tracking-[0.2em]"
            style={{ color: textColor }}
          >
            CHIQLY
          </span>
        </div>
      )}

      {/* Mobile device mockups */}
      {images.map((image, index) => {
        const center = index === 1;

        return (
          <motion.div
            key={image}
            initial={false}
            whileHover={
              reduceMotion ? undefined : { y: -6 }
            }
            transition={{ duration: 0.4 }}
            className={`absolute overflow-hidden rounded-[0.9rem] border-[3px] border-[#222] bg-[#222] shadow-2xl ${
              projectId === "chiqly"
  ? "aspect-[1/2]"
  : "aspect-[9/19.5]"
            } ${
              center
                ? "z-20 w-[26%]"
                : "z-10 w-[22%]"
            }`}
            style={{
              left:
                index === 0
                  ? "12%"
                  : center
                  ? "37%"
                  : "63%",
              top: center ? "20%" : "28%",
              rotate:
                index === 0
                  ? -9
                  : index === 2
                  ? 9
                  : 0,
            }}
          >
            <Image
              src={image}
              alt={`${title} application screenshot ${index + 1}`}
              fill
              unoptimized
              sizes="(max-width: 768px) 30vw, 200px"
              className="object-cover"
            />
          </motion.div>
        );
      })}
    </div>
  );
}