"use client";

import { useState } from "react";
import { students } from "@/lib/data";
import StudentCard from "./StudentCard";

const FILTERS = [
  "All",
  "Industrial Design",
  "Product Design",
  "Visual Communication",
  "Interaction Design",
] as const;

export default function StudentGallery() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");

  const filtered =
    active === "All"
      ? students
      : students.filter((s) => s.discipline === active);

  return (
    <div>
      <div className="mb-8 flex items-baseline gap-3">
        <h2 className="text-3xl font-black md:text-4xl">Bachelor Students</h2>
        <span className="font-mono text-sm text-mutedText md:text-base">
          ({filtered.length})
        </span>
      </div>

      {/* Filter buttons */}
      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const isActive = active === filter;
          const count =
            filter === "All"
              ? students.length
              : students.filter((s) => s.discipline === filter).length;
          return (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
                isActive
                  ? "border-orange bg-orange text-cream shadow-lg shadow-orange/20"
                  : "border-mutedText/25 text-textDark/70 hover:border-textDark hover:text-textDark"
              }`}
            >
              {filter === "All" ? "All Students" : filter}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none transition-colors ${
                  isActive
                    ? "bg-cream/25 text-cream"
                    : "bg-mutedText/15 text-mutedText group-hover:bg-textDark/10"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
        {filtered.map((student, i) => (
          <div
            key={`${active}-${student.id}`}
            className="animate-reveal-up"
            style={{ animationDelay: `${(i % 4) * 70}ms` }}
          >
            <StudentCard student={student} index={parseInt(student.id) - 1} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center font-mono text-sm text-mutedText">
          No students in this discipline yet.
        </p>
      )}
    </div>
  );
}
