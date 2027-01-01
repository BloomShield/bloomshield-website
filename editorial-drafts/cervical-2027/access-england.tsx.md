import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";

export const metadata = {
  title: "What would make this appointment possible? | BloomShield Insights",
  description: "England has a national screening offer. A local booking system can still decide who gets through.",
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027/access-england" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections/cervical-cancer-awareness-month-2027">← All four articles</Link>
        <article className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-700">
          <p className="eyebrow">Cervical Cancer Awareness Month · January 2027 · Part 2 of 4</p>
          <h1 className="heading mt-5">What would make this appointment possible?</h1>
          <p className="my-7 border-l-4 border-teal-600 pl-5 text-xl font-semibold">England has a national screening offer. A local booking system can still decide who gets through.</p>
          <p className="mt-5">London’s 2026 health profile reports that in 2024 the capital had England’s lowest cervical screening coverage in both age groups measured. That tells us where to look. It cannot tell us why a particular woman has not attended.</p>
          <p className="mt-5">Picture a woman who has read every reminder. She knows why screening matters. The last time she went, it hurt. This time she wants to know whether the nurse will stop if she asks.</p>
          <p className="mt-5">The answer is yes. You can ask to pause or stop at any point. You can also talk about what would help before deciding whether to go ahead. For someone weighing up another appointment, that may be the most useful information we can offer.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Start with the booking</h2>
          <p className="mt-5">In England, routine cervical screening is offered to people with a cervix aged 25 to 64, usually every five years after a negative high-risk HPV result. Follow your own invitation if it gives a different interval. If you think you are due and have heard nothing, contact your GP practice. People registered as male may need to ask the practice directly.</p>
          <p className="mt-5">Try saying “My last test was painful. Could I have a longer appointment with a female nurse and talk it through first?” Ask in advance about an interpreter, step-free access or bringing someone you trust. You can explain what you need without telling the receptionist everything that happened.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">Agree a signal before you start</h2>
          <p className="mt-5">The nurse uses a smooth instrument called a speculum to gently open the vagina so they can see the cervix. A soft brush collects a small sample. You can ask to see the equipment first, try a smaller speculum or lie on your side. If speaking might be difficult, agree that a raised hand means stop.</p>
          <p className="mt-5">If the test cannot be completed, ask what options you have for another visit. A conversation about pain is a useful outcome in its own right.</p>
          <h2 className="mt-10 font-display text-3xl font-semibold text-teal-950">How a practice could test a change</h2>
          <p className="mt-5">For six weeks, offer a nurse callback alongside standard booking. Ask patients who tried both routes what happened. Compare the share of people due who completed screening with the previous six weeks, checking separately for people who were already overdue. Record extra staff time and whether waits grew elsewhere.</p>
          <p className="mt-5">If only people who already find booking easy use the callback, a busy phone line could conceal a widening gap. Ask community partners to speak with people who never got through. Their accounts may explain what the appointment data leaves out.</p>
          <h2 className="mt-10 font-bold">Sources and further reading</h2>
          <ul className="my-5 text-teal-800 underline">
            <li><Link href="https://data.london.gov.uk/download/2z1kq/ec0/London%20Health%20Profile%20-%20Summary%20%282026%29.pdf#page=10">London Health Profile (2026), p. 10</Link></li>
            <li><Link href="https://www.nhs.uk/tests-and-treatments/cervical-screening/what-happens/">NHS · Your appointment</Link></li>
            <li><Link href="https://www.nhs.uk/tests-and-treatments/cervical-screening/when-youll-be-invited/">NHS · Invitations</Link></li>
            <li><Link href="/cancer-prevention-screening/cervical-screening#faqs">Cervical screening FAQs</Link></li>
          </ul>
          <Link className="block border-t pt-6 font-bold text-teal-800" href="/insights/series-collections/cervical-cancer-awareness-month-2027/nigeria">Next · After the outreach team packs up →</Link>
        </article>
      </div>
    </InsightsShell>
  );
}
