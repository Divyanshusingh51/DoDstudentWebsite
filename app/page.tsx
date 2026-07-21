import ProgramCard from "@/components/ProgramCard";
import Reveal from "@/components/Reveal";
import StudentGallery from "@/components/StudentGallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Floating centered pill nav */}
      <nav className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-dark/80 px-2 py-1.5 shadow-lg shadow-black/20 backdrop-blur-md">
          <span className="flex items-center gap-1.5 px-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-orange"></span>
            <span className="text-xs font-bold tracking-tight text-cream">
              DoD
            </span>
          </span>
          <a
            href="#programs"
            className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide text-cream/60 transition-colors hover:bg-white/10 hover:text-cream"
          >
            Programs
          </a>
          <a
            href="#students"
            className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide text-cream/60 transition-colors hover:bg-white/10 hover:text-cream"
          >
            Students
          </a>
          <a
            href="#contact"
            className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide text-cream/60 transition-colors hover:bg-white/10 hover:text-cream"
          >
            Contact
          </a>
          <a
            href="https://design.iitd.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-orange px-3 py-1.5 font-mono text-[11px] tracking-wide text-cream transition-all hover:bg-orangeBright"
          >
            IITD ↗
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-dark px-8 py-28 text-cream md:px-12 md:py-36">
        {/* Ambient glow */}
        <div className="animate-float pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="animate-fade-in mb-8 font-mono text-xs tracking-widest text-orange">
            SCHOOL OF DESIGN · IIT DELHI
          </p>
          <h1 className="animate-reveal-up mb-6 text-6xl font-black leading-[0.95] md:text-8xl lg:text-9xl">
            DESIGN <span className="gradient-text">FUTURE</span>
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
              className="group flex items-center gap-2 rounded-full bg-orange px-7 py-3 font-bold text-cream transition-all duration-300 hover:scale-105 hover:bg-orangeBright"
            >
              Meet the students
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="https://design.iitd.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-cream/20 px-7 py-3 font-bold text-cream transition-all duration-300 hover:border-cream hover:bg-cream/5"
            >
              Visit design.iitd.ac.in ↗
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
                "Product Design",
                "Visual Communication",
                "Interaction Design",
                "Design Thinking",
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

      {/* Community */}
      <section className="bg-cream px-8 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mb-10 text-4xl font-black leading-tight md:text-5xl">
              We are a community of{" "}
              <span className="text-orange">makers, thinkers, and doers.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-3xl text-base leading-relaxed text-textDark/70 md:text-lg">
              The Department of Design at IIT Delhi is a multidisciplinary space
              for experimentation, dialogue, and creation. We believe in design
              as a tool for social change and technological innovation.
            </p>
          </Reveal>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { n: "20", l: "Students" },
              { n: "4", l: "Disciplines" },
              { n: "2", l: "Programs" },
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

      {/* Programs — tighter whitespace, sleek cards */}
      <section
        id="programs"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-14 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h3 className="mb-8 text-3xl font-black md:text-4xl">Our Programs</h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <ProgramCard
                number="01"
                title="Bachelor of Design"
                description="A four-year foundational program in design thinking and craft."
                bgColor="bg-orange"
                textColor="text-cream"
                href="https://design.iitd.ac.in/programs-b-des.html"
              />
            </Reveal>
            <Reveal delay={120}>
              <ProgramCard
                number="02"
                title="Master of Design"
                description="An advanced two-year program for design specialization and research."
                bgColor="bg-darkGray"
                textColor="text-cream"
                href="https://design.iitd.ac.in/programs-m-des.html"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Students — filterable gallery */}
      <section
        id="students"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-16 md:px-12 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <StudentGallery />
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-mutedText/10 bg-cream px-8 py-16 md:px-12 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-8 font-mono text-xs font-bold tracking-widest text-orange">
              GET IN TOUCH
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mb-12 text-4xl font-black md:text-5xl">
              Department of Design
            </h2>
          </Reveal>
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal delay={120}>
              <div>
                <p className="mb-2 text-base leading-relaxed text-textDark/70">
                  Department of Design (DoD)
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
                    href="mailto:dodoffice@admin.iitd.ac.in"
                    className="link-underline font-bold text-textDark"
                  >
                    dodoffice@admin.iitd.ac.in
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-mono text-xs font-bold tracking-widest text-mutedText">
                    PHONE
                  </p>
                  <p className="font-bold text-textDark">011-2654 8731</p>
                </div>
                <div>
                  <p className="mb-1 font-mono text-xs font-bold tracking-widest text-mutedText">
                    WEBSITE
                  </p>
                  <a
                    href="https://design.iitd.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-bold text-textDark"
                  >
                    design.iitd.ac.in ↗
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer with real DoD links */}
      <footer className="border-t border-cream/10 bg-darkFooter px-8 py-14 text-cream md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <div className="mb-3 flex items-center gap-2">
                <div className="pulse-dot h-3 w-3 rounded-full bg-orange"></div>
                <p className="font-bold">Department of Design · IIT Delhi</p>
              </div>
              <p className="text-sm leading-relaxed text-cream/50">
                A multidisciplinary space for design education at IIT Delhi.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <p className="mb-3 font-mono text-[10px] tracking-widest text-cream/40">
                  DEPARTMENT
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://design.iitd.ac.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://design.iitd.ac.in/programs.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      Programs
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://design.iitd.ac.in/people.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      People
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-3 font-mono text-[10px] tracking-widest text-cream/40">
                  ADMISSIONS
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://design.iitd.ac.in/programs-b-des.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      B.Des
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://design.iitd.ac.in/programs-m-des.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      M.Des
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://design.iitd.ac.in/latest-news.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      Latest News
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-3 font-mono text-[10px] tracking-widest text-cream/40">
                  CONNECT
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://in.linkedin.com/company/department-of-design-indian-institute-of-technology-delhi-india"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:dodoffice@admin.iitd.ac.in"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      Email
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.iitd.ac.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/70 transition-colors hover:text-orange"
                    >
                      IIT Delhi ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 md:flex-row">
            <p className="text-xs text-cream/50">
              © 2025 Department of Design, IIT Delhi
            </p>
            <p className="font-mono text-[10px] tracking-widest text-cream/30">
              STUDENT SHOWCASE
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
