import Image from "next/image";
import Link from "next/link";
import { Architecture } from "@/components/architecture";
import { ArrowIcon, ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Rich } from "@/components/rich";
import photo from "@/public/hajra-ashraf.jpg";
import {
  about,
  currently,
  education,
  experience,
  featured,
  highlights,
  leadership,
  otherWork,
  profile,
  projects,
  skills,
} from "@/content/site";

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">{children}</span>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
    >
      {children}
      <ArrowIcon className="size-3.5" />
    </a>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-5xl gap-12 px-5 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Image
              src={photo}
              alt={`Portrait of ${profile.name}`}
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              sizes="128px"
              className="mb-6 size-28 rounded-full object-cover object-[50%_28%] ring-2 ring-accent ring-offset-4 ring-offset-bg sm:size-32"
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {profile.status}
            </p>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 font-mono text-sm text-accent">{profile.role} · Backend · AI Engineering</p>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-fg/90">{profile.headline}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.summary}</p>
            <p className="mt-5 flex items-center gap-1.5 text-sm text-muted">
              <PinIcon className="size-4" />
              {profile.location} · {profile.relocation}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
              >
                View my work <ArrowRightIcon className="size-4" />
              </Link>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                <DownloadIcon className="size-4" /> Download resume
              </a>
              <div className="flex items-center gap-1">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full text-muted transition hover:text-accent">
                  <GitHubIcon className="size-5" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full text-muted transition hover:text-accent">
                  <LinkedInIcon className="size-5" />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-10 place-items-center rounded-full text-muted transition hover:text-accent">
                  <MailIcon className="size-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Currently</p>
              <p className="mt-2 font-semibold">
                {currently.title} <span className="text-muted">at</span> {currently.company}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{currently.text}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {highlights.map((h) => (
                <div key={h.value} className="rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold text-accent">{h.value}</p>
                  <p className="mt-1 text-xs leading-snug text-muted">{h.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <SectionTitle eyebrow="About" title="Backend engineer, now building with AI" />
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>{about.personal}</p>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Beyond work</p>
                <ul className="mt-3 space-y-3">
                  {leadership.map((l) => (
                    <li key={l.role}>
                      <p className="font-medium">{l.role}</p>
                      <p className="text-sm text-muted">{l.org}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Off the keyboard</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">Books, poetry and short write-ups.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section id="experience" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <Reveal>
            <SectionTitle eyebrow="Experience" title="Where I've worked" />
          </Reveal>
          <ol className="relative space-y-8 sm:space-y-10 sm:border-l sm:border-line sm:pl-8">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span className="absolute -left-[39px] top-2 hidden size-3 rounded-full border-2 border-accent bg-bg sm:block" />
                <Reveal>
                  <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-semibold">
                        <span className="block sm:inline">{job.role}</span>
                        <span className="hidden text-muted sm:inline"> · </span>
                        <span className="text-accent">{job.company}</span>
                      </h3>
                      <p className="shrink-0 font-mono text-sm text-muted">{job.period}</p>
                    </div>
                    {job.intro && (
                      <p className="mt-4 leading-relaxed text-muted">
                        <Rich text={job.intro} />
                      </p>
                    )}
                    {job.groups.map((g, gi) => (
                      <div key={gi} className="mt-5">
                        {g.title && <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-fg/80">{g.title}</p>}
                        <ul className="space-y-2.5">
                          {g.bullets.map((b) => (
                            <li key={b} className="flex gap-3 leading-relaxed text-muted">
                              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                              <span>
                                <Rich text={b} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.stack.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <SectionTitle eyebrow="Projects" title="Things I've built" />
        </Reveal>

        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="border-b border-line bg-surface-2/60 p-5 sm:p-8">
              <Architecture />
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Featured project</p>
              <h3 className="mt-2 text-2xl font-semibold">{featured.name}</h3>
              <p className="mt-1 text-muted">{featured.tagline}</p>
              <p className="mt-4 leading-relaxed text-muted">{featured.description}</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {featured.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line bg-bg/50 p-4">
                    <p className="text-2xl font-semibold text-accent">{m.value}</p>
                    <p className="mt-1 text-xs text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-6 space-y-2.5">
                {featured.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <Rich text={b} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={featured.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
                >
                  Try the live demo <ArrowIcon className="size-4" />
                </a>
                <Link
                  href={`/projects/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
                >
                  Read the case study <ArrowRightIcon className="size-4" />
                </Link>
                <ExternalLink href={featured.links[1].href}>Source on GitHub</ExternalLink>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.name}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/60">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{p.tagline}</p>
                <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
                {p.bullets?.map((b) => (
                  <p key={b} className="mt-2 text-sm leading-relaxed text-muted">
                    {b}
                  </p>
                ))}
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                {p.links && (
                  <div className="mt-5 flex gap-4">
                    {p.links.map((l) => (
                      <ExternalLink key={l.href} href={l.href}>
                        {l.label}
                      </ExternalLink>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-fg/80">Other work</p>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {otherWork.map((w) => (
              <li key={w.name}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 px-5 py-4"
                >
                  <span>
                    <span className="font-medium group-hover:text-accent">{w.name}</span>
                    <span className="block text-sm text-muted">{w.text}</span>
                  </span>
                  <ArrowIcon className="size-4 shrink-0 text-muted group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <Reveal>
            <SectionTitle eyebrow="Skills" title="What I work with" />
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((s) => (
                <div key={s.area} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="font-semibold">{s.area}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <Chip key={i}>{i}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <SectionTitle eyebrow="Education" title="Where I studied" />
          <ul className="grid gap-4 sm:grid-cols-2">
            {education.map((e) => (
              <li key={e.degree} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="shrink-0 font-mono text-sm text-muted">{e.period}</p>
                </div>
                {e.school && <p className="mt-1 text-sm text-muted">{e.school}</p>}
                {e.score && <p className="mt-3 font-mono text-sm text-accent">{e.score}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-5 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center sm:p-14">
            <div className="hero-glow pointer-events-none absolute inset-0" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s build something together</h2>
              <p className="mx-auto mt-4 max-w-lg leading-relaxed text-muted">
                I&apos;m open to backend and AI engineering roles. The quickest way to reach me is email.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-fg transition hover:opacity-90"
              >
                <MailIcon className="size-5" /> {profile.email}
              </a>
              <div className="mt-6 flex justify-center gap-6 text-sm">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                  <LinkedInIcon className="size-4" /> LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                  <GitHubIcon className="size-4" /> GitHub
                </a>
                <a href={profile.resume} download className="inline-flex items-center gap-2 text-muted hover:text-accent">
                  <DownloadIcon className="size-4" /> Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
