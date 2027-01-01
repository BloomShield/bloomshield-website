import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";
import { CervicalSeries } from "@/components/cervical-series";

export const metadata = {
  title: "Cervical Cancer Awareness Month 2027 | BloomShield Insights",
  description: "From a GP booking in England to a referral in south-west Nigeria, follow the gaps in care and explore how we can measure whether digital tools help close them.",
  alternates: { canonical: "/insights/series-collections/cervical-cancer-awareness-month-2027" },
};

export default function Page() {
  return (
    <InsightsShell>
      <div className="container-page py-14">
        <Link className="font-bold text-teal-700" href="/insights/series-collections">← Series &amp; Collections</Link>
        <CervicalSeries landing />
      </div>
    </InsightsShell>
  );
}
