import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

const lede = "Request the Pre-Qual Pack or a project reference under NDA.";
export const metadata: Metadata = { title: "Contact & Pre-Qual Pack", description: lede, alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  return <StubPage id="pre-qual" eyebrow="Contact" title="Contact & Pre-Qual Pack" lede={lede} crumbs={[["Home", "/"], ["Contact", "/contact/"]]} />;
}
