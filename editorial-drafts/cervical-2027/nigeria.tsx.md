import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";

export const metadata = {
  title: "After the outreach team packs up | BloomShield Insights",
  description: "A study in south-west Nigeria asks us to look again at what counts as a successful screening day.",
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027/nigeria" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections/cervical-cancer-awareness-month-2027">← All four articles</Link>
        <article className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-700">
          <p className="eyebrow">Cervical Cancer Awareness Month · January 2027 · Part 3 of 4</p>
          <h1 className="heading mt-5">After the outreach team packs up</h1>
          <p className="my-7 border-l-4 border-teal-600 pl-5 text-xl font-semibold">A study in south-west Nigeria asks us to look again at what counts as a successful screening day.</p>
          <p className="mt-5">At the end of an outreach day, the easiest number to announce is how many women were screened. The harder number may take months to establish. Of those who needed further care, how many received it?</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">The 51 women behind the headline</h2>
          <p className="mt-5">In a study published in 2014, researchers in south-west Nigeria followed 108 women who screened positive by direct visual inspection in a community programme. Fifty-one did not attend follow-up as expected. Among the women researchers could reach, cost and time were prominent concerns.</p>
          <p className="mt-5">That finding belongs to one programme, using a particular screening method, more than a decade ago. It cannot tell us today’s national rate. It does give us a precise question for the next outreach event. What will the second visit demand of someone who could afford the first?</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Put the second visit in the budget</h2>
          <p className="mt-5">Imagine a woman who earns her living at a market stall. The first test is offered close to home. The next visit means paying for travel, finding someone to cover the stall and risking a day’s income if the clinic cannot see her. Another reminder may arrive exactly on time and change none of those things.</p>
          <p className="mt-5">Before outreach begins, agree with the receiving clinic how many appointments it can offer, what patients may have to pay and who will confirm attendance. Ask women which costs are hardest to meet. If travel is the barrier, test transport support. If women arrive and cannot be seen, protect clinic slots first.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Where ACCEPT SIMS™ fits</h2>
          <p className="mt-5">BloomShield designed ACCEPT SIMS™ to help teams follow women from screening through referral to outcome. For our Nigeria work, consider two separate lists. One contains earlier referrals with no documented outcome. The other contains women screened this month who need a next appointment.</p>
          <p className="mt-5">An older record may be incomplete because care happened elsewhere. Verify it before assuming someone missed care. For a new referral, agree a safe way to make contact and name the person responsible for checking back. Both lists need attention, but they call for different work.</p>
          <p className="mt-5">The question for the next team meeting is simple. Which referrals are still unresolved, and what can we do about each one this week?</p>
          <h2 className="mt-10 font-bold">Sources and further reading</h2>
          <ul className="my-5 text-teal-800 underline">
            <li><Link href="https://pubmed.ncbi.nlm.nih.gov/24678898/">South-west Nigeria follow-up study (2014)</Link></li>
            <li><Link href="https://www.who.int/news-room/fact-sheets/detail/cervical-cancer">WHO · Cervical cancer</Link></li>
            <li><Link href="/research-innovation/accept-sims-africa-partnerships">ACCEPT SIMS™ and Africa partnerships</Link></li>
            <li><Link href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs</Link></li>
          </ul>
          <Link className="block border-t pt-6 font-bold text-teal-800" href="/insights/series-collections/cervical-cancer-awareness-month-2027/measuring-impact">Next · Would we know if the gap had closed? →</Link>
        </article>
      </div>
    </InsightsShell>
  );
}
