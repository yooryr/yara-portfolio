
import type { ProjectMedia } from "@/data/project-media";
import { Play } from "lucide-react";

type Props = {
  video: NonNullable<ProjectMedia["video"]>;
  color: string;
  textColor: string;
};

export default function ProjectVideo({
  video,
  color,
  textColor,
}: Props) {
  const portrait = video.orientation === "portrait";

  return (
    <section className="border-t border-border py-10 md:py-14">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          Product walkthrough
        </span>

        <div className="h-px flex-1 bg-border" />
      </div>

      <div
        className={`grid items-center gap-8 overflow-hidden rounded-lg p-6 md:p-10 ${
          portrait ? "md:grid-cols-2" : ""
        }`}
        style={{
          backgroundColor: color,
          color: textColor,
        }}
      >
        {/* Video */}
        <div
          className={
            portrait
              ? "mx-auto w-full max-w-[260px]"
              : "mx-auto w-full max-w-3xl md:order-2"
          }
        >
          <div
            className={`overflow-hidden border-[5px] border-[#222] bg-[#222] shadow-xl ${
              portrait
                ? "rounded-[1.6rem]"
                : "rounded-xl"
            }`}
          >
            <video
              controls
              playsInline
              preload="none"
              poster={video.poster}
              aria-label={video.title}
              className={`block w-full bg-black object-contain ${
                portrait
                  ? "aspect-[884/1920] rounded-[1.2rem]"
                  : "aspect-[4/3] rounded-lg"
              }`}
            >
              <source
                src={video.src}
                type="video/mp4"
              />

              Your browser does not support video playback.
            </video>
          </div>
        </div>

        {/* Description */}
        <div className={portrait ? "" : "md:order-1"}>
          <div className="mb-4 flex items-center gap-2 opacity-70">
            <Play size={14} />

            <span className="font-mono text-[10px] uppercase tracking-widest">
              Application demonstration
            </span>
          </div>

          <h2 className="section-heading">
            {video.title}
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">
            {video.description}
          </p>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-widest opacity-60">
            Recorded product walkthrough
          </p>
        </div>
      </div>
    </section>
  );
}
