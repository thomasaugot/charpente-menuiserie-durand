import { HOME_STATS, HOME_STATS_COPY } from "@/constants/home-stats.constants"

// "Des chiffres qui parlent": the orange band with the four figures of the firm.
// Dark text on the orange (on-primary token: 6:1).
export function HomeStats() {
  return (
    <section aria-labelledby="stats-title" className="bg-primary text-on-primary px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-16 text-center">
          <h2 id="stats-title" className="text-title font-display mb-6">
            {HOME_STATS_COPY.title}
          </h2>
          <p className="text-intro mx-auto max-w-3xl">{HOME_STATS_COPY.lead}</p>
        </div>

        <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {HOME_STATS.map(({ Icon, value, label }) => (
            <li key={label} data-anim="scroll-reveal-columns" className="invisible text-center">
              <Icon className="mx-auto mb-4 size-12 shrink-0" />
              <p className="text-stat mb-2 tabular-nums">{value}</p>
              <p className="text-lead">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
