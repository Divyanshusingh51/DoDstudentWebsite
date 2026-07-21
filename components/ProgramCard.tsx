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
      className={`${bgColor} ${textColor} rounded-lg p-8 md:p-12 cursor-pointer transition-transform hover:scale-105`}
      onClick={handleClick}
      role={href ? "button" : undefined}
      tabIndex={href ? 0 : undefined}
      onKeyDown={(e) => {
        if (href && (e.key === "Enter" || e.key === " ")) {
          handleClick();
        }
      }}
    >
      <p className="text-xs tracking-widest font-bold opacity-70 mb-6">
        PROGRAM {number}
      </p>
      <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
        {title}
      </h3>
      <p className={`text-sm md:text-base leading-relaxed ${textColor} opacity-85`}>
        {description}
      </p>
    </div>
  );
}
