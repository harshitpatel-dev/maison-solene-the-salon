import Link from "next/link";

export default function LegalPage({ title }) {
  return (
    <section className="gutter page-enter flex min-h-[80svh] items-center pt-36 pb-24">
      <div className="max-w-2xl">
        <h1 className="display">{title}</h1>
        <p className="mt-8">This page is awaiting its final text and will be published before launch.</p>
        <Link href="/" className="text-link mt-8">
          Return home
        </Link>
      </div>
    </section>
  );
}
