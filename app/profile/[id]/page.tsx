import Link from "next/link";
import { students, Student } from "@/lib/data";

export function generateStaticParams() {
  return students.map((student) => ({
    id: student.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProfilePage({ params }: PageProps) {
  const { id } = await params;
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Student Not Found</h1>
          <Link href="/" className="text-orange hover:underline">
            ← Back to Students
          </Link>
        </div>
      </div>
    );
  }

  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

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

  return (
    <main className="min-h-screen bg-cream">
      {/* Header with back link and logo */}
      <header className="bg-cream py-6 px-8 md:px-12 flex justify-between items-center border-b border-mutedText/10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange"></div>
          <p className="font-bold text-textDark">DoD</p>
        </div>
        <Link
          href="/"
          className="text-xs text-textDark hover:text-orange transition-colors tracking-widest font-mono"
        >
          ← BACK TO STUDENTS
        </Link>
      </header>

      {/* Dark Hero with photo and info */}
      <section className="bg-dark text-cream py-16 md:py-24 px-8 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-start md:items-center">
          {/* Photo */}
          <div className="flex-shrink-0 w-full md:w-80">
            <div
              className={`${bgColor} relative w-full aspect-[4/5] md:aspect-square rounded-lg overflow-hidden flex items-center justify-center`}
            >
              <span className="absolute text-cream text-7xl font-black opacity-40">
                {initials}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/students/${student.id}.jpg`}
                alt={student.name}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <p className="text-xs tracking-widest text-orange mb-4 font-mono font-bold">
              STUDENT PROFILE — UNDERGRADUATE
            </p>
            <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
              {student.name}
            </h1>
            <p className="text-lg text-cream/70 mb-8">
              {student.discipline} · Class of 2024
            </p>

            {/* Meta */}
            <div className="space-y-6">
              <div>
                <p className="text-xs text-cream/50 tracking-widest font-mono mb-1">
                  PROGRAM
                </p>
                <p className="text-cream font-bold">B.Des</p>
              </div>
              <div>
                <p className="text-xs text-cream/50 tracking-widest font-mono mb-1">
                  FOCUS
                </p>
                <p className="text-cream font-bold">{student.discipline}</p>
              </div>
              <div>
                <p className="text-xs text-cream/50 tracking-widest font-mono mb-1">
                  EMAIL
                </p>
                <p className="text-cream font-bold">{student.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-widest text-orange mb-6 font-bold font-mono">
            SELECTED PROJECT
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-textDark">
            {student.projectTitle}
          </h2>
          <p className="text-lg text-textDark/70 max-w-3xl leading-relaxed mb-12">
            {student.projectBrief}
          </p>

          {/* Project image placeholder */}
          <div className="w-full bg-darkGray rounded-lg h-96 md:h-96 flex items-center justify-center mb-12">
            <p className="text-cream/40 text-sm font-mono">PROJECT VISUAL</p>
          </div>

          {/* Process */}
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="w-10 h-1 bg-orange mb-6"></div>
              <h3 className="text-xl font-bold text-textDark mb-3">
                The Brief
              </h3>
              <p className="text-textDark/70 leading-relaxed text-sm">
                Understanding the problem space and identifying key stakeholders,
                constraints, and opportunities. Research-driven insight informs the
                design direction.
              </p>
            </div>
            <div>
              <div className="w-10 h-1 bg-orange mb-6"></div>
              <h3 className="text-xl font-bold text-textDark mb-3">
                My Process
              </h3>
              <p className="text-textDark/70 leading-relaxed text-sm">
                Iterative exploration through sketches, prototypes, and user testing.
                Refining solutions based on feedback and observational insights from
                real-world contexts.
              </p>
            </div>
            <div>
              <div className="w-10 h-1 bg-orange mb-6"></div>
              <h3 className="text-xl font-bold text-textDark mb-3">
                The Outcome
              </h3>
              <p className="text-textDark/70 leading-relaxed text-sm">
                A thoughtful, user-centered design solution addressing the core problem.
                Delivered as a complete system with documentation and implementation
                guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-darkFooter text-cream py-12 px-8 md:px-12 border-t border-cream/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange"></div>
            <p className="font-bold">DoD Collective</p>
          </div>
          <p className="text-xs text-cream/50">
            © 2025 DoD Collective, IIT Delhi
          </p>
        </div>
      </footer>
    </main>
  );
}
