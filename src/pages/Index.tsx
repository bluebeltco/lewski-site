import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import headshot from "@/assets/michael-lewski.png";
import bluebeltLogo from "@/assets/bluebelt-logo.png";

const experience = [
  { role: "Founder & CEO", org: "Bluebelt", period: "Present" },
  { role: "Founder", org: "Antler", period: "2023" },
  { role: "MBA", org: "Ivey Business School", period: "" },
  { role: "Senior Advisor", org: "Office of the Premier of Ontario", period: "" },
  { role: "Lawrence National Centre", org: "Policy & Management", period: "" },
  { role: "Behr & Associates", org: "Advisory", period: "" },
  { role: "Bachelor of International Business", org: "Carleton University", period: "" },
];

const writing = [
  {
    title: "Care-er and The Good Life",
    desc: "Ivey Publishing case study on career, meaning, and the modern good life.",
    date: "Ivey Publishing",
    href: "https://www.iveypublishing.ca/s/product/career-and-the-good-life/01tOF000002QESnYAO",
  },
  {
    title: "The trades are the next frontier of AI",
    desc: "Why vocational work, not knowledge work, will be transformed first.",
    date: "Essay",
    href: "/writing/trades-ai",
    internal: true,
  },
  {
    title: "Workforce in the age of agents",
    desc: "Notes on building tools that actually move skill, not just signal it.",
    date: "Essay",
    href: "/writing/workforce-agents",
    internal: true,
  },
  {
    title: "Gen Z is out-earning Wall Street with a tool belt",
    desc: "How a 23-year-old electrician is making more than junior bankers, debt-free.",
    date: "Essay",
    href: "/writing/gen-z-trades",
    internal: true,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-[Inter,sans-serif]">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b hairline">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#" className="font-semibold tracking-tight">
            Michael Lewski
          </a>
          <nav className="hidden sm:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#focus" className="hover:text-foreground transition-colors">Bluebelt</a>
            <a href="#experience" className="hover:text-foreground transition-colors">Experience</a>
            <a href="#writing" className="hover:text-foreground transition-colors">Writing</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="relative pt-24 pb-12 md:pt-32 md:pb-16">
          <div className="absolute inset-0 hero-glow pointer-events-none -z-10" />
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 reveal">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono uppercase tracking-widest">Currently building Bluebelt</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-balance leading-[1.02] reveal reveal-delay-1">
            The world still <br className="hidden md:block" />
            has to be built.
          </h1>
          <a
            href="https://www.bluebelt.co"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-white px-5 py-3 hover:scale-[1.02] transition-transform reveal reveal-delay-2"
            aria-label="Visit Bluebelt"
          >
            <img
              src={bluebeltLogo}
              alt="Bluebelt"
              className="h-6 md:h-7 w-auto"
            />
          </a>
          <p className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground text-balance reveal reveal-delay-2">
            I'm the founder of Bluebelt. I work on the gap between the employers
            who need skilled trades and the people who do the work.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 reveal reveal-delay-3">
            <Button asChild size="lg" className="rounded-full">
              <a href="https://www.bluebelt.co" target="_blank" rel="noreferrer">
                View Bluebelt <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>
        </section>

        {/* About */}
        <Section id="about" label="01 / About">
          <div className="grid md:grid-cols-3 gap-10 md:gap-12 items-start">
            <div className="md:col-span-1 space-y-6">
              <div className="relative overflow-hidden rounded-2xl border hairline bg-[hsl(var(--surface))] aspect-[4/5]">
                <img
                  src={headshot}
                  alt="Portrait of Michael Lewski"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
                Founder, operator, builder.
              </h2>
            </div>
            <div className="md:col-span-2 space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm Michael Lewski. Most people call me Lewski. I spend my days with
                trades and industrial employers, recruiters and workers, working out
                why good people and good jobs still have such a hard time finding
                each other.
              </p>
              <p>
                Before Bluebelt, I was a Senior Advisor in the Office of the Premier
                of Ontario, and worked at the Lawrence National Centre for Policy and
                Management and at Behr &amp; Associates. I hold an MBA from Ivey and a
                Bachelor of International Business from Carleton.
              </p>

              <details className="group/bio rounded-xl border hairline bg-[hsl(var(--surface))] open:bg-[hsl(var(--surface-elevated))] transition-colors">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5 text-base font-medium text-foreground select-none">
                  <span>Read full bio</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground group-open/bio:hidden">
                    Expand +
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground hidden group-open/bio:inline">
                    Collapse −
                  </span>
                </summary>
                <div className="px-5 pb-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                  <p>
                    The economy keeps going digital, but the physical world still
                    has to be built, run and repaired. Data centres need
                    electricians. Mines need operators and millwrights. Energy needs
                    welders and technicians. Our roads and transit need crews.
                  </p>
                  <p>
                    The way those people get hired hasn't kept up. Employers wait
                    weeks for candidates who don't fit. Good recruiters spend more
                    time chasing clients than placing people. And skilled workers,
                    many of whom out-earn people with far more debt and far more
                    degrees, still find jobs by word of mouth.
                  </p>
                  <p>
                    I come from a family with roots in the trades, and I've seen
                    both sides of that gap. That's why I started{" "}
                    <span className="text-foreground font-medium">Bluebelt</span>:
                    to make hiring for the trades fast, fair and simple for everyone
                    involved.
                  </p>
                  <p>
                    I joined Antler as a founder in 2023, when Bluebelt began.
                    Bluebelt is self-funded and founder-owned, and has done over
                    $500,000 in deals.
                  </p>
                  <p>
                    Before Bluebelt, I worked in public policy and business: as a
                    Senior Advisor in the Office of the Premier of Ontario, at the
                    Lawrence National Centre for Policy and Management, and at Behr
                    &amp; Associates. I earned my MBA at Ivey, where I received the
                    Richard Ivey Excellence Award and the Nelson M. Davis
                    Scholarship, and was featured in the Ivey Publishing case
                    "Care-er and The Good Life."
                  </p>
                </div>
              </details>
            </div>
          </div>
        </Section>

        {/* Focus */}
        <Section id="focus" label="02 / Bluebelt">
          <div className="rounded-2xl border hairline bg-[hsl(var(--surface))] p-8 md:p-12 hover:border-foreground/20 transition-colors group">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="max-w-2xl">
                <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
                  Bluebelt
                </div>
                <h3 className="text-2xl md:text-4xl font-medium tracking-tight text-balance">
                  Skilled trades and industrial hiring, done right.
                </h3>
                <p className="mt-5 text-muted-foreground text-lg">
                  Bluebelt does skilled trades and industrial hiring. Employers post
                  roles for free and pay only when someone is hired. Vetted
                  recruiters work those roles and submit their best candidates, 3
                  strong fits within 5 business days.
                </p>
              </div>
              <a
                href="https://www.bluebelt.co"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium link-underline"
              >
                Visit Bluebelt <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <details className="group/bb mt-8 rounded-xl border hairline bg-background open:bg-[hsl(var(--surface-elevated))] transition-colors">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5 text-base font-medium select-none">
                <span>More on Bluebelt</span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground group-open/bb:hidden">
                  Expand +
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground hidden group-open/bb:inline">
                  Collapse −
                </span>
              </summary>
              <div className="px-5 pb-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  For employers, that means strong candidates fast, and no fee
                  until a hire is made.
                </p>
                <p>
                  For recruiters, it means getting paid on placements without
                  having to chase clients.
                </p>
                <p>
                  For workers, it means being put in front of employers who are
                  actually hiring for what they do.
                </p>
              </div>
            </details>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" label="03 / Experience">
          <ul className="divide-y divide-[hsl(var(--hairline))] border-y hairline">
            {experience.map((e) => (
              <li
                key={e.role + e.org}
                className="grid grid-cols-12 gap-4 py-3 md:py-4 group hover:bg-[hsl(var(--surface-elevated))] transition-colors px-2 -mx-2 rounded-md"
              >
                <span className="col-span-12 md:col-span-5 font-medium">{e.role}</span>
                <span className="col-span-8 md:col-span-5 text-muted-foreground">{e.org}</span>
                <span className="col-span-4 md:col-span-2 text-right font-mono text-xs uppercase tracking-widest text-muted-foreground self-center">
                  {e.period}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Writing */}
        <Section id="writing" label="04 / Writing">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight max-w-md text-balance">
              Notes on the trades, hiring and the people who build things.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {writing.map((p: any) => {
              const isInternal = p.internal;
              const Tag: any = isInternal ? Link : p.href ? "a" : "article";
              const linkProps = isInternal
                ? { to: p.href }
                : p.href
                ? { href: p.href, target: "_blank", rel: "noreferrer" }
                : {};
              return (
                <Tag
                  key={p.title}
                  {...linkProps}
                  className="group block rounded-xl border hairline p-6 bg-[hsl(var(--surface))] hover:border-foreground/20 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
                    {p.date}
                  </div>
                  <h3 className="text-lg font-medium leading-snug mb-3 text-balance">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  <ArrowUpRight className="h-4 w-4 mt-6 text-muted-foreground group-hover:text-foreground transition-colors" />
                </Tag>
              );
            })}
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="py-10 md:py-14">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              05 / Contact
            </div>
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-balance leading-[1.05]">
              Let's talk.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Always up for a conversation with employers who need skilled people,
              recruiters who fill trades roles, and anyone who cares about the
              people who build things.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <a href="mailto:mike@bluebelt.co">
                  <Mail className="mr-2 h-4 w-4" /> mike@bluebelt.co
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="https://www.linkedin.com/in/lewski-m/" target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="https://x.com/lewski__" target="_blank" rel="noreferrer">
                  X <ArrowUpRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="https://www.instagram.com/sweet.lew_/" target="_blank" rel="noreferrer">
                  Instagram <ArrowUpRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t hairline">
        <div className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Michael Lewski</span>
          <span className="font-mono">lewski.ca</span>
        </div>
      </footer>
    </div>
  );
};

const Section = ({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="py-10 md:py-14 border-t hairline">
    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
      {label}
    </div>
    {children}
  </section>
);

export default Index;
