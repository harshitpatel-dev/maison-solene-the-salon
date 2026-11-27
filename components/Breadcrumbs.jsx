import Link from "next/link";

export default function Breadcrumbs({ trail, className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="eyebrow flex flex-wrap items-center gap-x-3 text-brandy">
        {trail.map(({ label, href }, index) => (
          <li key={label} className="flex items-center gap-3">
            {index > 0 && <span aria-hidden="true">/</span>}
            {href ? (
              <Link href={href} className="inline-block py-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
