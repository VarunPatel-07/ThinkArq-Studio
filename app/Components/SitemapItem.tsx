import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { prettify } from "../Helper/ui";

interface SitemapItemProps {
  label: string;
  href: string;
}

export const SitemapItem = ({ label, href }: SitemapItemProps) => {
  return (
    <Link
      href={href}
      title={prettify(label)}
      className="svc-card group flex items-center justify-between gap-4 rounded-2xl bg-[#F3F3F3] px-5 py-4 text-[#191A23]">
      <span className="font-space-grotesk text-base font-medium">{prettify(label)}</span>
      <span className="svc-arrow grid place-items-center w-8 h-8 shrink-0 rounded-full bg-white text-[#191A23]">
        <HiArrowRight className="w-4 h-4" aria-hidden="true" />
      </span>
    </Link>
  );
};
