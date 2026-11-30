import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

const lede = "Company registration (NIB), Sandwich Panel TKDN certificate and test reports, presented as readable text.";
export const metadata: Metadata = { title: "Credentials & certificates", description: lede, alternates: { canonical: "/credentials/" } };

export default function CredentialsPage() {
  return <StubPage eyebrow="Credentials" title="Credentials & certificates" lede={lede} crumbs={[["Home", "/"], ["Credentials", "/credentials/"]]} />;
}
