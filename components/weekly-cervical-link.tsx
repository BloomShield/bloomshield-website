"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const articles = [
  "/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap",
  "/insights/series-collections/cervical-cancer-awareness-month-2027/access-england",
  "/insights/series-collections/cervical-cancer-awareness-month-2027/nigeria",
  "/insights/series-collections/cervical-cancer-awareness-month-2027/measuring-impact"
];

// London is on GMT throughout January.
function currentPart() {
  const now = Date.now();
  if (now < Date.UTC(2027, 0, 1) || now >= Date.UTC(2027, 1, 1)) return -1;
  return Math.min(3, Math.floor((now - Date.UTC(2027, 0, 1)) / 604800000));
}

export function WeeklyCervicalLink() {
  const [part, setPart] = useState(-1);
  useEffect(() => {
    const refresh = () => setPart(currentPart());
    refresh();
    const timer = window.setInterval(refresh, 60000);
    return () => window.clearInterval(timer);
  }, []);
  return part < 0 ? null : (
    <Link className="mb-4 block font-bold text-[#f4c25b] underline underline-offset-4" href={articles[part]}>
      Read this week’s article · Part {part + 1} of 4 →
    </Link>
  );
}
