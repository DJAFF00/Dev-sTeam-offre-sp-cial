import { Code2 } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          light ? "bg-brand text-white" : "bg-brand text-white"
        }`}
        aria-hidden
      >
        <Code2 className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span
        className={`font-display text-lg font-extrabold tracking-tight ${
          light ? "text-white" : "text-ink dark:text-white"
        }`}
      >
        {siteData.brand.name}
      </span>
    </span>
  );
}
