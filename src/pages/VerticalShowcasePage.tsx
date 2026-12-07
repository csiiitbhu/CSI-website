import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { verticalCards, type VerticalSlug } from '../data/verticalCards'
import usePageMeta from '../components/usePageMeta'

export default function VerticalShowcasePage({ id }: { id: VerticalSlug }) {
  const index = verticalCards.findIndex((card) => card.id === id)
  const vertical = verticalCards[index >= 0 ? index : 0]
  const nextVertical = verticalCards[(index + 1) % verticalCards.length]
  const otherVerticals = verticalCards.filter((card) => card.id !== vertical.id)

  usePageMeta(`${vertical.title} | CSI`, vertical.heroLine)

  return (
    <div>
      {/* Hero line + vertical switcher */}
      <section className="relative overflow-hidden border-b border-border bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              hash="verticals"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="size-4" />
              Back to home
            </Link>

            <nav aria-label="All verticals" className="flex flex-wrap gap-2">
              {verticalCards.map((option) => {
                const isCurrent = option.id === vertical.id
                return (
                  <Link
                    key={option.id}
                    to={option.to}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      isCurrent
                        ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                        : 'border-border bg-card text-foreground hover:border-primary hover:text-primary'
                    }`}
                  >
                    <span className="mr-1.5 opacity-75">{option.number}</span>
                    {option.title}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="mt-8 flex items-baseline gap-4">
            <span className="text-2xl font-bold text-primary sm:text-3xl">
              {vertical.number}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              {vertical.title}
            </h1>
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {vertical.heroLine}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {vertical.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured projects grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          Featured projects
        </h2>
        <p className="mt-1 text-muted-foreground">
          Placeholder highlights from {vertical.title}.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vertical.featuredProjects.map((project, idx) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:border-primary"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-secondary">
                  <span>{project.tag}</span>
                  <span className="font-bold text-primary">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </div>
              <p className="mt-6 text-xs font-medium tracking-wider text-muted-foreground/80 uppercase">
                Placeholder project
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Explore all other verticals */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="text-lg font-extrabold text-foreground sm:text-xl">
          Explore other verticals
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {otherVerticals.map((other) => {
            const isNext = other.id === nextVertical.id
            return (
              <Link
                key={other.id}
                to={other.to}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:border-primary"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-primary">
                        {other.number}
                      </span>
                      <span className="font-bold text-foreground group-hover:text-primary">
                        {other.title}
                      </span>
                    </div>
                    {isNext && (
                      <span className="text-xs font-semibold text-secondary">
                        Next
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {other.heroLine}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Open {other.title}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
