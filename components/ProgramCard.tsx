"use client";

import { useRouter } from "next/navigation";

interface ProgramCardProps {
  number: string;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  href?: string;
}

export default function ProgramCard({
  number,
  title,
  description,
  bgColor,
  textColor,
  href,
}: ProgramCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    }
  };

  return (
    <div
      className={`${bgColor} ${textColor} group relative overflow-hidden rounded-2xl p-8 md:p-12 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        href
          ? "cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/25"
          : ""
      }`}
      onClick={handleClick}
      role={href ? "button" : undefined}
      tabIndex={href ? 0 : undefined}
      onKeyDown={(e) => {
        if (href && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Radial glow that follows on hover */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <p className="text-xs tracking-widest font-bold opacity-70 mb-6 font-mono">
          PROGRAM {number}
        </p>
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-current opacity-40 transition-all duration-500 ease-out group-hover:rotate-45 group-hover:opacity-100">
          ↗
        </span>
      </div>

      <h3 className="relative text-3xl md:text-4xl font-black mb-4 leading-tight">
        {title}
      </h3>
      <p
        className={`relative text-sm md:text-base leading-relaxed ${textColor} opacity-85`}
      >
        {description}
      </p>
    </div>
  );
}
