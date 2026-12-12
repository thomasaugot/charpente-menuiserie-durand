import { HOME_ENGAGEMENTS, HOME_ENGAGEMENTS_COPY } from "@/constants/home-engagements.constants"

// "Nos engagements": six cards of what the firm promises (quote, insurance, team, materials,
// delays, satisfaction). 1 column on a phone, 2 on a tablet, 3 from lg.
export function HomeEngagements() {
  return (
    <section aria-labelledby="engagements-title" className="brick-bg px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-16 text-center">
          <p className="text-eyebrow text-primary-text mb-4 font-mono">{HOME_ENGAGEMENTS_COPY.eyebrow}</p>
          <h2 id="engagements-title" className="text-title font-display text-text">
            {HOME_ENGAGEMENTS_COPY.title}
          </h2>
        </div>

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {HOME_ENGAGEMENTS.map(({ Icon, title, description }) => (
            <li
              key={title}
              data-anim="scroll-reveal"
              className="bg-surface shadow-custom-light hover:shadow-custom-medium invisible rounded-2xl p-8 transition-shadow duration-300"
            >
              <div className="bg-primary/10 mb-6 flex size-16 items-center justify-center rounded-xl">
                <Icon className="text-primary-text size-6 shrink-0" />
              </div>
              <h3 className="text-card-title text-text mb-4">{title}</h3>
              <p className="text-body">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
