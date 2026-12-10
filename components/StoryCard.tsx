import Link from "next/link";
import { stories, type StoryProject } from "@/content/site";

const categoryName = (slug: string) => stories.categories.find((c) => c.slug === slug)?.name ?? slug;

/**
 * Client story teaser. The client name shows only once the client has approved
 * being named (plan §10); until then the category stands in.
 */
export function StoryCard({ project }: { project: StoryProject }) {
  const subtitle = project.clientApproved ? project.client : categoryName(project.category);
  return (
    <Link
      href={`/client-stories/#${project.slug}`}
      className="group flex flex-col border border-pale border-t-2 border-t-navy px-5 pt-4 pb-5 transition-colors hover:bg-mist"
    >
      <h3 className="text-xl leading-[1.15] font-semibold text-navy group-hover:text-royal">{project.title}</h3>
      <p className="mt-2 text-[0.8rem] tracking-[0.15em] text-steel uppercase">{subtitle}</p>
    </Link>
  );
}
