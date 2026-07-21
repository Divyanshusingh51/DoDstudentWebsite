import Link from "next/link";
import { students } from "@/lib/data";
import StudentCard from "@/components/StudentCard";
import ProgramCard from "@/components/ProgramCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-dark text-cream py-24 px-8 md:py-32 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            DESIGN{" "}
            <span className="text-orange">FUTURE</span>
          </h1>
          <p className="text-xs tracking-widest text-cream/60 mb-8 font-mono">
            SCHOOL OF DESIGN
          </p>
          <p className="text-lg text-cream/70 max-w-2xl leading-relaxed">
            A multidisciplinary space for design education at IIT Delhi.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-widest text-orange mb-8 font-bold font-mono">
            A GUIDING BELIEF
          </p>
          <blockquote className="text-3xl md:text-5xl font-black leading-tight text-textDark">
            "We craft resilient, strategic, and human-centered designers ready
            to tackle the complex challenges of the modern industry."
          </blockquote>
        </div>
      </section>

      {/* Community */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12 border-t border-mutedText/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
            We are a community of{" "}
            <span className="text-orange">
              makers, thinkers, and doers.
            </span>
          </h2>
          <p className="text-base md:text-lg text-textDark/70 max-w-3xl leading-relaxed">
            The School of Design at IIT Delhi is a multidisciplinary space for
            experimentation, dialogue, and creation. We believe in design as a
            tool for social change and technological innovation.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12 border-t border-mutedText/10">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-black mb-12">Our Programs</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <ProgramCard
              number="01"
              title="Bachelor of Design"
              description="A four-year foundational program in design thinking and craft."
              bgColor="bg-orange"
              textColor="text-cream"
            />
            <ProgramCard
              number="02"
              title="Master of Design"
              description="An advanced two-year program for design specialization and research."
              bgColor="bg-darkGray"
              textColor="text-cream"
            />
          </div>
        </div>
      </section>

      {/* Students */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12 border-t border-mutedText/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 flex items-baseline gap-3">
            <h2 className="text-3xl md:text-4xl font-black">
              Bachelor Students
            </h2>
            <span className="text-sm md:text-base text-mutedText font-mono">
              ({students.length})
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {students.map((student) => (
              <Link key={student.id} href={`/profile/${student.id}`}>
                <StudentCard student={student} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-cream py-20 md:py-28 px-8 md:px-12 border-t border-mutedText/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-widest text-orange mb-8 font-bold font-mono">
            GET IN TOUCH
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-12">
            School of Design
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-textDark/70 text-base leading-relaxed mb-2">
                Department of Design (DoD Collective)
              </p>
              <p className="text-textDark/70 text-base leading-relaxed mb-2">
                Indian Institute of Technology Delhi
              </p>
              <p className="text-textDark/70 text-base leading-relaxed">
                Hauz Khas, New Delhi 110016
              </p>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-xs text-mutedText tracking-widest font-bold mb-1 font-mono">
                  EMAIL
                </p>
                <p className="text-textDark font-bold">hello@dod.design</p>
              </div>
              <div>
                <p className="text-xs text-mutedText tracking-widest font-bold mb-1 font-mono">
                  PHONE
                </p>
                <p className="text-textDark font-bold">+91 11 2659 1234</p>
              </div>
              <div>
                <p className="text-xs text-mutedText tracking-widest font-bold mb-1 font-mono">
                  HOURS
                </p>
                <p className="text-textDark font-bold">
                  Mon–Fri 9:00 AM – 5:00 PM
                </p>
              </div>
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
