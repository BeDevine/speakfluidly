import type { Metadata } from "next";
import HotelsContent from "./hotels-content";

export const metadata: Metadata = {
  title: "English Coaching for Hotel Teams in Da Nang | Speak Fluidly",
  description:
    "On-site English speaking coaching for hotel and resort staff in Da Nang and Hoi An, with a PGCE-qualified native teacher. Book a free trial session for your team.",
  alternates: { canonical: "/hotels", languages: { en: "/hotels", vi: "/hotels/vi" } },
  openGraph: {
    title: "English Coaching for Hotel Teams in Da Nang | Speak Fluidly",
    description: "On-site English speaking coaching for hotel and resort teams in Da Nang.",
  },
};

export default function HotelsPage() {
  return <HotelsContent lang="en" />;
}
