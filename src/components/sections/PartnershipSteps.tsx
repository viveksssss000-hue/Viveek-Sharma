import Link from "next/link";

import { ArrowRightIcon, iconByName } from "@/components/ui/icons";
import { Eyebrow, Section } from "@/components/sections/Section";
import { partnership } from "@/content/home";

/**
 * How the partnership works, in three cards: the firm sends the work, our team
 * does it and our team lead reviews it, the firm reviews it and delivers it.
 *
 * This replaced the two-card chooser. The card style is the same one, so the
 * page keeps its look.
 */
export function PartnershipSteps() {
  return (
    <Section tone="paper" id="partnership" tight>
      <div className="mx-auto max-w-text text-center">
        <Eyebrow>{partnership.eyebrow}</Eyebrow>
        <h2 className="mt-3">{partnership.h2}</h2>
        <p className="mx-auto mt-4 measure text-lead text-ink-muted">
          {partnership.intro}
        </p>
      </div>

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {partnership.steps.map((step, index) => {
          const Icon = iconByName[step.icon];
          return (
            <li
              key={step.title}
              className="rv-item relative overflow-hidden rounded-[16px] border border-border bg-surface p-6 pt-8 shadow-rest lg:p-8 lg:pt-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-fern to-fern/50"
              />
              <span
                aria-hidden="true"
                className="mb-5 inline-flex size-12 items-center justify-center rounded-[14px] bg-sand text-fern"
              >
                <Icon size={24} />
              </span>
              <h3 className="font-serif text-h3 font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-3 text-body text-ink-muted">{step.body}</p>
            </li>
          );
        })}
      </ol>

      <div className="mt-10 text-center">
        <Link
          href={partnership.link.href}
          className="group inline-flex min-h-11 items-center gap-2 text-fern underline decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          {partnership.link.label}
          <ArrowRightIcon
            size={18}
            className="transition-transform duration-150 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </Section>
  );
}
