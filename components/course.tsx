import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Award, CheckCircle2, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section'
import { course } from '@/lib/content'

/** Course cover drawn in CSS, so it follows both themes. */
export function CourseCover() {
  return (
    <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden bg-gradient-to-br from-accent-1/25 via-accent-4/15 to-accent-5/20 p-7 sm:p-9">
      <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />
      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          <Sparkles className="size-3.5 text-accent-1" />
          {course.provider}
        </span>
        <span className="rounded-full bg-accent-1 px-3 py-1 text-xs font-semibold text-white">New</span>
      </div>

      <div className="relative py-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Certificate Course</p>
        <p className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          Applied AI for <span className="text-gradient-static">Everyday Life</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {course.tools.map((t) => (
            <span key={t} className="rounded-lg border border-border bg-background/60 px-3 py-1 text-xs text-foreground backdrop-blur">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-4 backdrop-blur">
        <Award className="size-8 shrink-0 text-accent-1" />
        <p className="text-sm text-muted-foreground">
          <span className="block font-medium text-foreground">Certificate of Completion</span>
          Verifiable, awarded on finishing the course
        </p>
      </div>
    </div>
  )
}

function Stats() {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {course.stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse rounded-xl border border-border bg-secondary/40 p-3 text-center">
          <dt className="mt-0.5 text-xs text-muted-foreground">{s.label}</dt>
          <dd className="text-2xl font-bold text-gradient-static">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function EnrolButton() {
  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg bg-accent-1 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-accent-1/20 btn-glow transition-all hover:bg-accent-1/90"
    >
      Enrol on Topmate
      <ArrowUpRight className="size-4" />
    </a>
  )
}

/** Feature block for the home page. */
export function CourseHighlight() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
      <SectionHeading label="My Course" title="Learn Applied AI with me" description={course.tagline} />
      <Reveal className="mt-10">
        <div className="grid overflow-hidden rounded-3xl glass-panel lg:grid-cols-2">
          <CourseCover />
          <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
            <Stats />
            <p className="leading-relaxed text-muted-foreground">{course.summary}</p>
            <div className="flex flex-wrap items-center gap-5">
              <EnrolButton />
              <Link href="/course" className="group inline-flex items-center gap-2 text-sm font-medium text-accent-1">
                What&apos;s inside
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/** Full details for the Course page. */
export function CourseDetails() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <Reveal>
        <div className="grid overflow-hidden rounded-3xl glass-panel lg:grid-cols-2">
          <CourseCover />
          <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
            <Stats />
            <p className="leading-relaxed text-muted-foreground">{course.summary}</p>
            <ul className="space-y-3">
              {course.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-1" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-3">
              <EnrolButton />
              <p className="text-xs text-muted-foreground">
                Instant download after payment · Lifetime access · Checkout is handled by Topmate
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <SectionHeading className="mt-20" label="Use Cases" title="Built for real, everyday work" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {course.useCases.map((u) => (
          <Reveal key={u.title}>
            <div className="h-full rounded-2xl glass-panel p-6 antigravity-hover">
              <h3 className="text-base font-semibold text-foreground">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
