import Image from "next/image";
import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";

export const metadata = {
  title: "Who gets the chance to prevent cervical cancer? | BloomShield Insights",
  description: "What do WHO’s 90–70–90 targets mean in England, the United States and Nigeria? Look closely at who gets counted and who gets missed.",
  openGraph: { images: ["/images/insights/cervical-hero.webp"] },
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections/cervical-cancer-awareness-month-2027">← Series overview</Link>
        <Image src="/images/insights/cervical-hero.webp" alt="BloomShield Insights · Cervical Cancer Awareness Month, Part 1 of 4. 90:70:90 — vaccination, screening and treatment." width={1672} height={941} priority sizes="(max-width: 1152px) 100vw, 1152px" className="mx-auto mt-8 h-auto w-full max-w-6xl rounded-2xl" />
        <article className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-700">
          <p className="eyebrow">Cervical Cancer Awareness Month · January 2027 · Part 1 of 4</p>
          <h1 className="heading mt-5">Who gets the chance to prevent cervical cancer?</h1>
          <p className="my-7 border-l-4 border-teal-600 pl-5 text-xl font-semibold">What do WHO’s 90–70–90 targets mean in England, the United States and Nigeria? Look closely at who gets counted and who gets missed.</p>
          <p className="mt-5">Give a school nurse, a screening coordinator and an oncologist the same question. “Are we on course to eliminate cervical cancer?” Each could give you an accurate answer about their own service. You would still need all three answers to know how well the health system was doing.</p>
          <p className="mt-5">That is the power of three numbers the World Health Organization (WHO) has asked every country to work towards by 2030.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">What does 90–70–90 mean?</h2>
          <div className="mt-5 rounded-2xl bg-teal-50 p-6 text-teal-950"><strong className="text-xl">90% · Vaccination</strong><p className="mt-2">By their 15th birthday, 90 out of every 100 girls should be fully vaccinated against human papillomavirus (HPV), the virus responsible for almost all cervical cancers.</p></div>
          <div className="mt-5 rounded-2xl bg-teal-50 p-6 text-teal-950"><strong className="text-xl">70% · Screening</strong><p className="mt-2">At least 70 out of every 100 women should have been screened with a high-performance test, such as an HPV DNA test, by age 35 and again by age 45.</p></div>
          <div className="mt-5 rounded-2xl bg-teal-50 p-6 text-teal-950"><strong className="text-xl">90% · Treatment and care</strong><p className="mt-2">Of every 100 women identified with cervical precancer, 90 should receive treatment. Separately, of every 100 women diagnosed with invasive cervical cancer, 90 should receive appropriate management.</p></div>
          <p className="mt-5">The numbers describe different groups of people. The 70 women are not a subset of the 90 vaccinated girls. And the final 90 gives us two distinct responsibilities. Treating precancer can prevent cancer developing. A woman who already has cancer needs timely care for the disease she has.</p>
          <p className="mt-5">The 2030 targets are milestones. Elimination as a public health problem means bringing the annual rate of new cervical cancers below four per 100,000 women and keeping it there. Cases can still occur. Every health system will still need to recognise symptoms, investigate them and provide care.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Why England, the United States and Nigeria all have a stake</h2>
          <p className="mt-5">Vaccinating a girl today offers protection for years to come. It does little for her mother if she needs treatment for precancer this week. Screening her mother can identify that need, but the benefit depends on whether she can get treated. A country that invests in only one part of this work leaves a generation waiting.</p>
          <p className="mt-5">The targets give countries a shared destination. How people reach care depends on where they live. Ages 35 and 45 are global milestones for measuring progress. Follow your local screening programme and personal clinical advice, including any earlier invitations.</p>
          <p className="mt-5">In England, the NHS has set an ambition to eliminate cervical cancer by 2040. A GP practice can issue every invitation on time and still offer no appointment a particular shift worker can attend. Can she book without losing a day’s pay?</p>
          <p className="mt-5">In the United States, a programme run by the Centers for Disease Control and Prevention helps eligible women on low incomes with little or no insurance access screening and diagnostic services. If a woman needs further care, who helps her find out where she can go and what she will have to pay?</p>
          <p className="mt-5">In Nigeria, the 2023 HPV vaccine rollout included schools and community venues. That second route matters. A school register can tell a team which pupils missed vaccination day. Where does the team find the girl whose name was never on the register?</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Who gets the chance to prevent cervical cancer?</h2>
          <p className="mt-5">At BloomShield, we would read the numbers a second time. This time, we would ask each service to show us who was included in the count, who was left out and what happened next.</p>
          <h3 className="mt-8 text-2xl font-bold text-teal-900">The first 90 · Which girls are missing from the register?</h3>
          <p className="mt-5">The following examples use invented figures. Imagine a district with 1,000 girls reaching their 15th birthday. Schools list 800 of them. If 720 are fully vaccinated, the school programme can report 90% coverage among those on its register.</p>
          <p className="mt-5">What do we know about the other 200? Suppose the district has no records for those 200. Some may have been vaccinated elsewhere. Counting them all as unvaccinated would be a mistake. Leaving them out would be another. The district can confirm 72% coverage so far. It needs to reconcile clinic and community records and find out who still needs an offer.</p>
          <h3 className="mt-8 text-2xl font-bold text-teal-900">The 70 · Where does the average hide a gap?</h3>
          <p className="mt-5">Take two neighbourhoods with 1,000 women between them reaching age 35. In this example, 640 of 800 women in one neighbourhood have been screened. In the other, 60 of 200 have.</p>
          <div className="mt-5 rounded-2xl bg-teal-50 p-6 text-teal-950"><strong className="text-xl">70% overall · 80% in one neighbourhood · 30% in the other</strong><p className="mt-2">The district reaches the first screening milestone. Yet seven in ten women in the second neighbourhood have missed it.</p></div>
          <p className="mt-5">Before paying for another awareness campaign, ask where access broke down. Did women receive an invitation? Could they book? Was a sample taken and a valid result obtained? Did the result reach them? Each answer points to a different change.</p>
          <p className="mt-5">Then repeat the exercise at 45. Count how many women returned for the second screen. A total of tests performed can include several tests for one woman while another has never been screened.</p>
          <h3 className="mt-8 text-2xl font-bold text-teal-900">The final 90 · Did care actually happen?</h3>
          <p className="mt-5">Suppose a service treats 95 of 100 women with precancer. Its oncology team confirms appropriate management for 14 of 20 women with invasive cancer. Pool the figures and the service appears to reach 91%. Keep them separate and the picture changes. Precancer treatment reached 95%. Invasive cancer care reached only 70%.</p>
          <p className="mt-5">For the six women whose care remains unconfirmed, a referral letter cannot tell us whether they are waiting, receiving care elsewhere or struggling to afford the journey. Someone needs to find out. And even perfect treatment figures among diagnosed women cannot tell us how many never reached diagnosis.</p>
          <p className="mt-5">These examples show why the first question we ask about a percentage is “Out of whom?”</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">What we would change on Monday morning</h2>
          <p className="mt-5">At the next service review, choose one community where fewer women complete care. Invite local women and frontline staff to identify the point where the service loses contact. Agree one change, name the person responsible and set a date to check whether the gap narrowed.</p>
          <p className="mt-5">That is also the question behind our work on ACCEPT SIMS™ in Africa. Can a team follow a woman from a screening result to a documented outcome, recognise when the next step is overdue and act while it still matters?</p>
          <figure id="accept-sims" className="mx-auto my-8 max-w-xl scroll-mt-32 overflow-hidden rounded-2xl border border-teal-950 bg-white">
            <a href="https://accept-sims.bloomshield.org/" className="block">
              <Image src="/images/insights/accept-pedestal.webp" width={1536} height={1024} sizes="(max-width: 576px) 100vw, 576px" alt="Open the ACCEPT SIMS™ research demonstrator" />
            </a>
            <figcaption className="bg-white p-5 text-left text-sm leading-6 text-slate-600">
              <strong>ACCEPT SIMS™ | BloomShield.</strong> A research demonstrator that uses synthetic data to show how teams can track cervical screening results, referrals and follow-up care.
              <a href="https://accept-sims.bloomshield.org/" className="mt-2 block font-bold text-teal-800 underline underline-offset-4">Explore the live demonstrator →</a>
            </figcaption>
          </figure>
          <p className="mt-5">A digital record can flag an unresolved referral. If the woman has already spent her travel money getting to a clinic that had no appointment for her, the next useful intervention may be a confirmed slot and a bus fare.</p>
          <p className="mt-5">For January, put 90–70–90 on the wall. Under each number, write the name of the community furthest from reaching it. That is where we would start.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">One question that cannot wait</h2>
          <p className="mt-5">If you notice unusual vaginal bleeding, including after sex, a change in discharge, pain during sex or persistent pelvic pain, seek medical advice promptly. In the UK, contact your GP even if screening is booked or your last result was reassuring. Screening is for prevention. Symptoms need their own assessment.</p>
          <h2 className="mt-10 font-bold">Sources and further reading</h2>
          <ul className="my-5 text-teal-800 underline">
            <li><Link href="https://www.who.int/initiatives/cervical-cancer-elimination-initiative">WHO · Elimination and the 90–70–90 targets</Link></li>
            <li><Link href="https://www.england.nhs.uk/publication/cervical-cancer-elimination-by-2040-plan-for-england/">NHS England · Elimination plan for 2040</Link></li>
            <li><Link href="https://www.cdc.gov/breast-cervical-cancer-screening/about/screenings.html">CDC · Screening support in the United States</Link></li>
            <li><Link href="https://www.unicef.org/nigeria/press-releases/nigeria-vaccinate-77-million-girls-against-leading-cause-cervical-cancer">UNICEF Nigeria · HPV vaccination rollout</Link></li>
            <li><Link href="/research-innovation/accept-sims-africa-partnerships">BloomShield · ACCEPT SIMS™ and Africa partnerships</Link></li>
            <li><Link href="https://www.who.int/news-room/fact-sheets/detail/cervical-cancer">WHO · Cervical cancer</Link></li>
            <li><Link href="https://www.nhs.uk/conditions/cervical-cancer/symptoms/">NHS · Symptoms</Link></li>
            <li><Link href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs</Link></li>
          </ul>
          <Link className="block border-t pt-6 font-bold text-teal-800" href="/insights/series-collections/cervical-cancer-awareness-month-2027">View the 4-part series →</Link>
          <p className="mt-2 text-base">Coming 8 January · What would make this appointment possible?</p>
        </article>
      </div>
    </InsightsShell>
  );
}
