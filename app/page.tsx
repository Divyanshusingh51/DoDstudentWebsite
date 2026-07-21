import { students } from "@/lib/data";
import StudentCard from "@/components/StudentCard";
import ProgramCard from "@/components/ProgramCard";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 border-b border-cream/10 bg-dark/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4 md:px-12">
          <div className="flex items-center gap-2">
            <div className="pulse-dot h-3 w-3 rounded-full bg-orange"></div>
            <p className="font-bold tracking-tight text-cream">DoD</p>
          </div>
          <div className="hidden items-center gap-8 font-mono text-xs tracking-widest text-cream/60 md:flex">
            <a href="#programs" className="link-underline transition-colors hover:text-cream">
              PROGRAMS
            </a>
            <a href="#students" className="link-underline transition-colors hover:text-cream">
              STUDENTS
            </a>
            <a href="#contact" className="link-underline transition-colors hover:text-cream">
              CONTACT
            </a>
          </div>
          <a
            href="#students"
            className="rounded-full bg-orange px-5 py-2 font-mono text-xs tracking-widest text-cream transition-all duration-300 hover:bg-orangeBright hover:scale-105"
          >
            EXPLORE →
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-dark px-8 py-24 text-cream md:px-12 md:py-32">
        {/* Ambient glow */}
        <div className="animate-float pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="animate-fade-in mb-8 font-mono text-xs tracking-widest text-orange">
            SCHOOL OF DESIGN · IIT DELHI
          </p>
          <h1 className="animate-reveal-up mb-6 text-6xl font-black leading-[0.95] md:text-8xl lg:text-9xl">
            DESIGN{" "}
            <span className="gradient-text">FUTURE</span>
          </h1>
          <p
            className="animate-reveal-up max-w-2xl text-lg leading-relaxed text-cream/70 md:text-xl"
            style={{ animationDelay: "150ms" }}
          >
            A multidisciplinary space for design education — where makers,
            thinkers, and doers craft what comes next.
          </p>

          <div
            className="animate-reveal-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <a
              href="#students"
              className="group flex items-center gap-2 rounded-full bg-orange px-7 py-3 font-bold text-cream transition-all duration-300 hover:bg-orangeBright hover:scale-105"
            >
              Meet the students
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#programs"
              className="rounded-full border border-cream/20 px-7 py-3 font-bold text-cream transition-all duration-300 hover:border-cream hover:bg-cream/5"
            >
              View programs
            </a>
          </div>
        </div>
      </section>

      {/* Marquee band */}
      <div className="marquee-mask overflow-hidden border-y border-dark/10 bg-orange py-4 text-cream">
        <div className="marquee-track font-black uppercase tracking-tight">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center">
              {[
                "Industrial Design",
                "Visual Communication",
                "Interaction Design",
                "Design Thinking",
                "Human-Centered",
              ].map((word) => (
                <span key={word} className="flex items-center">
                  <span className="px-6 text-2xl md:text-3xl">{word}</span>
                  <span className="text-2xl opacity-60 md:text-3xl">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Quote */}
      <section className="bg-cream px-8 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-8 font-mono text-xs font-bold tracking-widest text-orange">
              A GUIDING BELIEF
            </p>
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="text-3xl font-black leading-tight text-textDark md:text-5xl">
              &ldquo;We craft resilient, strategic, and human-centered designers
              ready to tackle the{" "}
              <span className="text-orange">complex challenges</span> of the
              modern industry.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Community */}
      <section className="border-t border-mutedText/10 bg-cream px-8 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mb-10 text-4xl font-black leading-tight md:text-5xl">
              We are a community of{" "}
              <span className="text-orange">makers, thinkers, and doers.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-3xl text-base leading-relaxed text-textDark/70 md:text-lg">
              The School of Design at IIT Delhi is a multidisciplinary space for
              experimentation, dialogue, and creation. We believe in design as a
              tool for social change and technological innovation.
            </p>
          </Reveal>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { n: "20", l: "Students" },
              { n: "2", l: "Programs" },
              { n: "3", l: "Disciplines" },
              { n: "'24", l: "Class of" },
            ].map((stat, i) => (
              <Reveal key={stat.l} delay={i * 80}>
                <div className="border-l-2 border-orange pl-4">
                  <p className="text-4xl font-black text-textDark md:text-5xl">
                    {stat.n}
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-widest text-mutedText">
                    {stat.l.toUpperCase()}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section
        id="programs"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h3 className="mb-12 text-3xl font-black md:text-4xl">Our Programs</h3>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <ProgramCard
                number="01"
                title="Bachelor of Design"
                description="A four-year foundational program in design thinking and craft."
                bgColor="bg-orange"
                textColor="text-cream"
                href="#students"
              />
            </Reveal>
            <Reveal delay={120}>
              <ProgramCard
                number="02"
                title="Master of Design"
                description="An advanced two-year program for design specialization and research."
                bgColor="bg-darkGray"
                textColor="text-cream"
                href="#students"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Students */}
      <section
        id="students"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 flex items-baseline gap-3">
              <h2 className="text-3xl font-black md:text-4xl">
                Bachelor Students
              </h2>
              <span className="font-mono text-sm text-mutedText md:text-base">
                ({students.length})
              </span>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {students.map((student, i) => (
              <Reveal key={student.id} delay={(i % 4) * 80}>
                <StudentCard student={student} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-8 font-mono text-xs font-bold tracking-widest text-orange">
              GET IN TOUCH
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mb-12 text-4xl font-black md:text-5xl">
              School of Design
            </h2>
          </Reveal>
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal delay={120}>
              <div>
                <p className="mb-2 text-base leading-relaxed text-textDark/70">
                  Department of Design (DoD Collective)
                </p>
                <p className="mb-2 text-base leading-relaxed text-textDark/70">
                  Indian Institute of Technology Delhi
                </p>
                <p className="text-base leading-relaxed text-textDark/70">
                  Hauz Khas, New Delhi 110016
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="space-y-6">
                <div>
                  <p className="mb-1 font-mono text-xs font-bold tracking-widest text-mutedText">
                    EMAIL
                  </p>
                  <a
                    href="mailto:hello@dod.design"
                    className="link-underline font-bold text-textDark"
                  >
                    hello@dod.design
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-mono text-xs font-bold tracking-widest text-mutedText">
                    PHONE
                  </p>
                  <p className="font-bold text-textDark">+91 11 2659 1234</p>
                </div>
                <div>
                  <p className="mb-1 font-mono text-xs font-bold tracking-widest text-mutedText">
                    HOURS
                  </p>
                  <p className="font-bold text-textDark">
                    Mon–Fri 9:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cream/10 bg-darkFooter px-8 py-12 text-cream md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="pulse-dot h-3 w-3 rounded-full bg-orange"></div>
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
