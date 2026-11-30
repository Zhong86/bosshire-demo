import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

const lede = "Indonesian MEP engineering contractor with a panel and ducting factory in KIIC Karawang and an office in PIK, Jakarta.";
export const metadata: Metadata = { title: "About Green Cold", description: lede, alternates: { canonical: "/about/" } };

export default function AboutPage() {
  return <StubPage eyebrow="About" title="About Green Cold" lede={lede} crumbs={[["Home", "/"], ["About", "/about/"]]} />;
}
