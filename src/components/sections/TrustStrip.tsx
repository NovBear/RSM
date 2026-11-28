import { CalendarCheck, HandCoins, ShieldCheck, Users } from "lucide-react";

const items = [
  {
    icon: Users,
    title: "Experienced Roofing Team",
    body: "A well-established Bristol company with a team of highly experienced roofers.",
  },
  {
    icon: ShieldCheck,
    title: "Guaranteed Workmanship",
    body: "All roofing work guaranteed, with guarantees advertised for up to 15 years.",
  },
  {
    icon: HandCoins,
    title: "No Deposit Required",
    body: "Nothing to pay up front — and no deposit to find before we start.",
  },
  {
    icon: CalendarCheck,
    title: "Pay on Completion",
    body: "Payment falls due when the work is finished and you have signed it off.",
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Why homeowners trust R.S.M. Roofing" className="relative border-b border-navy/10 bg-ivory">
      <div className="container-wide">
        <ul className="grid divide-y divide-navy/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className={`flex gap-4 py-6 sm:py-7 lg:px-6 lg:first:pl-0 lg:last:pr-0 ${
                i < 2 ? "sm:border-b sm:border-navy/10 lg:border-b-0" : ""
              } ${i % 2 === 0 ? "sm:pr-6" : "sm:pl-6 lg:pl-6"}`}
            >
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-navy/[0.055] text-burnt">
                <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[0.9rem] font-bold leading-snug text-navy">{title}</h2>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-navy/55">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
