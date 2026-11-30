import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" crumbs={[["Home", "/"]]} />
      <section className="section">
        <div className="container">
          <p className="lede">This page does not exist or has moved.</p>
          <p>
            <Link className="btn btn-green" href="/">Go to the home page</Link>{" "}
            <Link className="btn btn-outline" href="/credentials/">See our credentials</Link>
          </p>
        </div>
      </section>
    </>
  );
}
