import { WeeklyCervicalLink } from "./weekly-cervical-link";
import Image from "next/image";
import Link from "next/link";

export function CervicalSeries({ landing = false }: { landing?: boolean }) {
  const Heading = landing ? "h1" : "h2";
  return (
    <section className="my-10 grid gap-7 rounded-[2rem] bg-[#062f2f] p-6 text-white sm:p-10 lg:grid-cols-2 lg:items-center">
      <div>
        <Link className="mb-6 block" href={landing ? "#cervical-articles" : "/insights/series-collections/cervical-cancer-awareness-month-2027"}>
          <Image src="/images/insights/cervical-series.webp" alt="4-part series · Cervical Cancer Awareness Month · 90:70:90" width={1254} height={1254} className="mx-auto h-auto w-full max-w-sm rounded-2xl" sizes="(max-width: 420px) 90vw, 384px" />
        </Link>
        <p className="text-sm font-bold text-[#f4c25b]">January 2027 · Cervical Cancer Awareness Month</p>
        <Heading className="mt-4 font-display text-3xl font-semibold sm:text-4xl">Cervical cancer prevention and the inequality gap</Heading>
        <p className="mt-4 leading-7 text-teal-50">From a GP booking in England to a referral in south-west Nigeria, follow the gaps in care and explore how we can measure whether digital tools help close them.</p>
        <div className="mt-6 flex flex-wrap gap-5 font-bold">
          {!landing && <Link href="/insights/series-collections/cervical-cancer-awareness-month-2027" className="underline underline-offset-4">Explore the series</Link>}
          <Link className="text-[#f4c25b] underline underline-offset-4" href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs →</Link>
        </div>
      </div>
      <div id="cervical-articles" className="scroll-mt-32"><WeeklyCervicalLink />
      <ol className="grid gap-3">
        <li><Link className="block rounded-2xl bg-white p-4 font-semibold text-teal-950 hover:bg-teal-50" href="/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap">
          <span className="block text-sm text-teal-700">Part 1 · 90–70–90 and global inequalities</span>
          Who gets the chance to prevent cervical cancer? →
          {landing && <span className="mt-2 block font-normal text-slate-600">What do WHO’s 90–70–90 targets mean in England, the United States and Nigeria? Look closely at who gets counted and who gets missed.</span>}
        </Link></li>
        <li><Link className="block rounded-2xl bg-white p-4 font-semibold text-teal-950 hover:bg-teal-50" href="/insights/series-collections/cervical-cancer-awareness-month-2027/access-england">
          <span className="block text-sm text-teal-700">Part 2 · Access in England</span>
          What would make this appointment possible? →
          {landing && <span className="mt-2 block font-normal text-slate-600">England has a national screening offer. A local booking system can still decide who gets through.</span>}
        </Link></li>
        <li><Link className="block rounded-2xl bg-white p-4 font-semibold text-teal-950 hover:bg-teal-50" href="/insights/series-collections/cervical-cancer-awareness-month-2027/nigeria">
          <span className="block text-sm text-teal-700">Part 3 · Follow-up in Nigeria</span>
          After the outreach team packs up →
          {landing && <span className="mt-2 block font-normal text-slate-600">A study in south-west Nigeria asks us to look again at what counts as a successful screening day.</span>}
        </Link></li>
        <li><Link className="block rounded-2xl bg-white p-4 font-semibold text-teal-950 hover:bg-teal-50" href="/insights/series-collections/cervical-cancer-awareness-month-2027/measuring-impact">
          <span className="block text-sm text-teal-700">Part 4 · Digital tools and impact</span>
          Would we know if the gap had closed? →
          {landing && <span className="mt-2 block font-normal text-slate-600">A digital record can make missed care visible. An evaluation must establish who benefited and who was left out.</span>}
        </Link></li>
      </ol></div>
    </section>
  );
}
