import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";

export const metadata = {
  title: "Would we know if the gap had closed? | BloomShield Insights",
  description: "A digital record can make missed care visible. An evaluation must establish who benefited and who was left out.",
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027/measuring-impact" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections/cervical-cancer-awareness-month-2027">← All four articles</Link>
        <article className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-700">
          <p className="eyebrow">Cervical Cancer Awareness Month · January 2027 · Part 4 of 4</p>
          <h1 className="heading mt-5">Would we know if the gap had closed?</h1>
          <p className="my-7 border-l-4 border-teal-600 pl-5 text-xl font-semibold">A digital record can make missed care visible. An evaluation must establish who benefited and who was left out.</p>
          <p className="mt-5">Suppose 100 women need further assessment. Fifty live close to the clinic and fifty travel from farther away. In the first round, 40 nearby women and 20 distant women complete assessment on time. In the second, 50 nearby women and 20 distant women do.</p>
          <p className="mt-5">Overall completion has risen from 60% to 70%. The gap between the two groups has widened from 40 to 60 percentage points. Every additional timely assessment went to someone living nearby.</p>
          <p className="mt-5">These are illustrative numbers. They show why we would hesitate to declare success on the strength of a single rising line.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Two tools and a question each can help answer</h2>
          <p className="mt-5">With ScreenConnect Digital™, BloomShield’s research demonstrator, we can use synthetic records to explore what a team sees when a result is delayed, a phone number changes or a referral stalls. Can a navigator identify the next action and who owns it? Testing that with fictional records gives us a way to improve the design before evaluating care.</p>
          <p className="mt-5">For ACCEPT SIMS™ in Nigeria, the implementation question goes further. If a team uses referral tracking alongside a named navigator and reserved clinic slots, do more women actually complete the recommended assessment in time?</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">How we would test it</h2>
          <p className="mt-5">Agree the appropriate time window with local clinicians for each referral type. Count everyone due, including people without a working phone. Verify completed visits with receiving services. Keep unknown outcomes visible and report informed declines separately.</p>
          <p className="mt-5">Introduce the changes in stages across comparable sites where feasible. Compare changes over the same period, recording staffing, fees and transport disruptions. Ask how often staff used the system, how much time it took and whether women felt safe receiving messages on shared phones. Offer a non-digital route throughout.</p>
          <p className="mt-5">If navigation and extra appointments arrive together, any improvement belongs to the combined service until we can separate their effects. A software login tells us little about which change mattered.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Return to the fifty women farther away</h2>
          <p className="mt-5">If their completion rate stays at 40%, bring the findings back to them. Would a different clinic day help? Is the nearer service unable to offer the assessment? Their answers should determine what gets tested next. That is the work we want January’s awareness campaign to set in motion.</p>
          <h2 className="mt-10 font-bold">Sources and further reading</h2>
          <ul className="my-5 text-teal-800 underline">
            <li><Link href="/insights/innovation-in-practice/screenconnect-digital-research-demonstrator">ScreenConnect Digital™ research demonstrator</Link></li>
            <li><Link href="https://pubmed.ncbi.nlm.nih.gov/24678898/">South-west Nigeria follow-up study (2014)</Link></li>
            <li><Link href="https://www.who.int/news-room/fact-sheets/detail/cervical-cancer">WHO · Cervical cancer</Link></li>
            <li><Link href="/research-innovation/accept-sims-africa-partnerships">ACCEPT SIMS™ and Africa partnerships</Link></li>
            <li><Link href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs</Link></li>
          </ul>
          <Link className="block border-t pt-6 font-bold text-teal-800" href="/insights/series-collections/cervical-cancer-awareness-month-2027">Return to the collection →</Link>
        </article>
      </div>
    </InsightsShell>
  );
}
