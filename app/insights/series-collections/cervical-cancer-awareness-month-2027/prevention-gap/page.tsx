import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";

export const metadata = {
  title: "Who gets the chance to prevent cervical cancer? | BloomShield Insights",
  description: "Vaccination, screening and treatment can prevent cervical cancer. Where you live still shapes whether you can reach all three.",
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections/cervical-cancer-awareness-month-2027">← All four articles</Link>
        <article className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-700">
          <p className="eyebrow">Cervical Cancer Awareness Month · January 2027 · Part 1 of 4</p>
          <h1 className="heading mt-5">Who gets the chance to prevent cervical cancer?</h1>
          <p className="my-7 border-l-4 border-teal-600 pl-5 text-xl font-semibold">Vaccination, screening and treatment can prevent cervical cancer. Where you live still shapes whether you can reach all three.</p>
          <p className="mt-5">Imagine two women who hear exactly the same message at a community event. Both decide to attend screening. One leaves with an appointment near work. The other leaves with a phone number for a clinic two bus journeys away, uncertain what a second visit might cost.</p>
          <p className="mt-5">A survey at the door could record a perfect result. Both understood the message. Both intend to act. Follow them for a month and the picture may look very different.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Where prevention comes apart</h2>
          <p className="mt-5">The World Health Organization reports that cervical cancer incidence and death rates are highest in low- and middle-income countries. It points to unequal access to HPV vaccination, screening and treatment. Each depends on different people and services doing their part, often years apart.</p>
          <p className="mt-5">Consider what that means for one family. A daughter may be offered HPV vaccination through school. Who reaches her if she is out of school? Her mother may be offered screening at a local outreach event. Who arranges the next visit if the test finds something that needs attention?</p>
          <p className="mt-5">A vaccination team can count doses. A screening team can count samples. It takes a deliberate effort to find the people neither team reached, or to learn what happened after a referral left the building.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">What we would ask in January</h2>
          <p className="mt-5">At BloomShield, we would start a community conversation with a map. Mark where someone can get vaccinated, screened, assessed and treated. Then ask residents to add the details a directory leaves out. What does the journey cost? Can you get home the same day? Can you speak privately to someone who knows what happens next?</p>
          <p className="mt-5">Try that exercise in Kent and again with a partner in Lagos. The answers should shape two local plans. The shared question is whether the person with the hardest journey has a fair chance of completing it.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">One question that cannot wait</h2>
          <p className="mt-5">If you notice unusual vaginal bleeding, including after sex, a change in discharge, pain during sex or persistent pelvic pain, seek medical advice promptly. In the UK, contact your GP even if screening is booked or your last result was reassuring. Screening is for prevention. Symptoms need their own assessment.</p>
          <h2 className="mt-10 font-bold">Sources and further reading</h2>
          <ul className="my-5 text-teal-800 underline">
            <li><Link href="https://www.who.int/news-room/fact-sheets/detail/cervical-cancer">WHO · Cervical cancer</Link></li>
            <li><Link href="https://www.nhs.uk/conditions/cervical-cancer/symptoms/">NHS · Symptoms</Link></li>
            <li><Link href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs</Link></li>
          </ul>
          <Link className="block border-t pt-6 font-bold text-teal-800" href="/insights/series-collections/cervical-cancer-awareness-month-2027/access-england">Next · What would make this appointment possible? →</Link>
        </article>
      </div>
    </InsightsShell>
  );
}
