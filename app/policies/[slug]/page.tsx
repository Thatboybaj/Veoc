import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyBody } from "@/components/sections/policies/PolicyBody";
import { PolicyHero } from "@/components/sections/policies/PolicyHero";
import { getPolicy, policies } from "@/data/policies";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = PageProps<"/policies/[slug]">;

/** Both policies are prerendered at build time. */
export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

// The whole page depends on the slug, and every valid slug is prerendered, so
// there is no URL-independent shell worth streaming first. Reading `params`
// at the top (rather than inside <Suspense>) also lets unknown slugs answer
// with a real 404 status instead of a streamed 200.
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return {};
  return pageMeta({
    title: policy.title,
    description: `${policy.title} for ${site.name}, covering how the studio works with clients and website visitors.`,
    path: `/policies/${slug}`,
  });
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <div className="bg-ink">
      <PolicyHero policy={policy} />
      <PolicyBody policy={policy} />
    </div>
  );
}
