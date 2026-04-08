import { ResourceLibrary } from "@/components/skill-stad/resource-library";

export const metadata = {
  title: "Resources",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Learning resources
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl text-sm leading-relaxed">
        Unified cards with title, tech tag, and type. Filter by category in real
        time, or suggest a new link for admin review before it is published.
      </p>
      <ResourceLibrary />
    </div>
  );
}
