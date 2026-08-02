import { SectionHead } from '@/components/composed/section-head'
import { TokenField } from '@/components/interactive/token-field'

export function About() {
  return (
    <section aria-labelledby="about-title" className="py-24 md:py-32">
      <SectionHead eyebrow="About" title="Opinionated about the boring parts." id="about-title" />

      <div className="grid items-start gap-12 lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div className="reveal-group flex max-w-measure flex-col gap-6 text-body text-fg-muted">
          <p>
            I started in agency work, where you ship in six weeks and never see the thing again.
            That taught me speed. The decade since — three product companies, two of them
            pre-Series-B — taught me the other half:{' '}
            <strong className="font-medium text-fg">
              the code you write in month one is the constraint everyone else lives inside in year
              three.
            </strong>
          </p>
          <p>
            So I care disproportionately about the unglamorous layer. Token naming. Focus order. The
            exact moment a skeleton loader stops helping and starts lying. I would rather spend a
            week deleting a component API than a quarter supporting a bad one.
          </p>
          <p>
            Right now I am most interested in editors and real-time tooling — anywhere latency is
            felt rather than measured. If your app has a canvas, a document model, or a table with
            fifty thousand rows in it, we will get along.
          </p>
          <p>
            Outside of that: bouldering badly, restoring a 1972 Braun radio, and a long-running
            argument with myself about whether CSS Grid made layout too easy.
          </p>
        </div>

        {/* Nested radii demonstrate the rule they are named after:
            frame 28 − 8 padding = panel 20 − 6 padding = card 14. */}
        <figure className="reveal m-0 rounded-frame border border-hairline bg-surface p-2 shadow-[0_1px_2px_rgb(0_0_0/0.4),0_8px_32px_rgb(0_0_0/0.24)]">
          <div className="rounded-panel border border-hairline bg-elevated p-1.5">
            <div
              aria-hidden="true"
              className="relative aspect-4/5 overflow-hidden rounded-card bg-surface shadow-[inset_0_1px_0_var(--color-inner-highlight)]"
            >
              <TokenField />
            </div>
          </div>
          <figcaption className="flex justify-between gap-4 px-2 pt-3 pb-0.5 font-mono text-eyebrow text-fg-faint uppercase">
            <span>Corner harmony</span>
            <span>28 − 8 = 20 − 6 = 14</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
