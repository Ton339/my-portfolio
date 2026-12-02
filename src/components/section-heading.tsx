import type { LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/motion-wrapper";

// Icon tile and title on the left, a short line of context on the right.
// The last word of the title takes the gradient, as in the original theme.
export function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <FadeIn>
      <div className="mb-12 grid items-end gap-4 border-b pb-6 md:grid-cols-[1fr_20rem] md:gap-12">
        <div className="flex items-center gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
            <Icon className="size-5" aria-hidden />
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            {words.length > 0 && `${words.join(" ")} `}
            <span className="gradient-text">{last}</span>
          </h2>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </FadeIn>
  );
}
