import { ArrowUpRight } from "lucide-react";
import SmartLink from "@/components/SmartLink";

export function Arrow() {
  return <ArrowUpRight className="arrow" size={16} strokeWidth={1.5} aria-hidden="true" />;
}

export default function ArrowLink({ href, children, className = "" }) {
  return (
    <SmartLink href={href} className={`text-link ${className}`}>
      {children}
      <Arrow />
    </SmartLink>
  );
}
