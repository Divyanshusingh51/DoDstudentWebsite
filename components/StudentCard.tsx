"use client";

import { Student } from "@/lib/data";
import { useRouter } from "next/navigation";

interface StudentCardProps {
  student: Student;
}

export default function StudentCard({ student }: StudentCardProps) {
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
      className="group cursor-pointer transition-transform hover:scale-105"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleClick();
        }
      }}
    >
      {/* Photo placeholder */}
      <div
        className={`${bgColor} w-full aspect-video rounded-lg flex items-center justify-center mb-4 transition-opacity group-hover:opacity-90`}
      >
        <span className="text-white text-2xl font-bold opacity-50">
          {initials}
        </span>
      </div>
      {/* Info */}
      <div>
        <h3 className="font-bold text-textDark text-sm md:text-base leading-tight">
          {student.name}
        </h3>
        <p className="text-xs md:text-sm text-mutedText mt-1">
          {student.discipline}
        </p>
      </div>
    </div>
  );
}
