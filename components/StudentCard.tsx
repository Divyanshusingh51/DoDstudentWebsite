"use client";

import { Student } from "@/lib/data";
import { useRouter } from "next/navigation";

interface StudentCardProps {
  student: Student;
  index?: number;
}

export default function StudentCard({ student, index = 0 }: StudentCardProps) {
  const router = useRouter();

  // Deterministic color from student ID for placeholder photo tile
  const colors = [
    "bg-orange",
    "bg-dark",
    "bg-darkGray",
    "bg-mutedText",
    "bg-orange",
    "bg-dark",
    "bg-darkGray",
    "bg-orange",
  ];
  const colorIndex = (parseInt(student.id) - 1) % colors.length;
  const bgColor = colors[colorIndex];

  // Get initials
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handleClick = () => {
    router.push(`/profile/${student.id}`);
  };

  return (
    <div
      className="group cursor-pointer select-none"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Photo */}
      <div
        className={`${bgColor} relative w-full aspect-[4/5] rounded-xl overflow-hidden flex items-center justify-center mb-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-black/20`}
      >
        {/* Initials fallback (shown if photo fails to load) */}
        <span className="absolute text-white text-3xl font-black opacity-40">
          {initials}
        </span>

        {/* Student headshot */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/students/${student.id}.jpg`}
          alt={student.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />

        {/* Gradient for legibility of badges */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        {/* Shine sweep */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

        {/* View arrow badge */}
        <div className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-cream text-textDark opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-lg leading-none">↗</span>
        </div>

        {/* Index tag */}
        <span className="absolute left-3 top-3 font-mono text-[10px] tracking-widest text-white/50">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Info */}
      <div>
        <h3 className="font-bold text-textDark text-sm md:text-base leading-tight transition-colors duration-300 group-hover:text-orange">
          {student.name}
        </h3>
        <p className="text-xs md:text-sm text-mutedText mt-1">
          {student.discipline}
        </p>
      </div>
    </div>
  );
}
