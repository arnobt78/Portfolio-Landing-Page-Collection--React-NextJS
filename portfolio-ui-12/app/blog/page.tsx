import type { Metadata } from "next";
import {
  extractUniqueBlogCategories,
  fetchAndSortBlogPosts,
} from "app/lib/utils";
import { NewsletterSignUp } from "@/app/components/NewsletterSignUp";
import { BlogPostList } from "@/app/components/BlogPostList";
import { CategorySelect } from "@/app/components/CategorySelect";
import { FeaturedBlogCard } from "@/app/components/FeaturedBlogCard";
import { GridWrapper } from "@/app/components/GridWrapper";
import clsx from "clsx";
import { WaveText } from "@/app/components/WaveText";

/** Blog index: featured cards, category filter (searchParams.category), post list, newsletter. */
export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insightful and helpful content curated for you. Articles by John Doe on front-end, design, and dev.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const allPublishedBlogPosts = fetchAndSortBlogPosts();
  const categories = Array.from(
    extractUniqueBlogCategories(allPublishedBlogPosts),
  );
  const counts = Object.fromEntries(categories.map((cat) => [cat.toLowerCase(), allPublishedBlogPosts.filter((post) => post.categories?.some((value) => value.toLowerCase() === cat.toLowerCase())).length]));
  counts.all = allPublishedBlogPosts.length;
  const category = (await searchParams).category?.toLowerCase() || "";

  const displayedPosts = category
    ? allPublishedBlogPosts.filter((post) =>
        post.categories?.map((cat) => cat.toLowerCase()).includes(category),
      )
    : allPublishedBlogPosts;

  const featuredPosts = !category && (
    <GridWrapper>
      <ul className="z-50 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {allPublishedBlogPosts.length > 0 ? (
          <>
            {allPublishedBlogPosts.slice(0, 4).map((post, index) => (
              <FeaturedBlogCard
                key={post.slug}
                slug={post.slug}
                imageName={post.imageName}
                title={post.title}
                summary={post.summary}
                className={clsx(
                  // Hide the fourth article on mobile and desktop
                  index === 3 && "hidden md:block lg:hidden",
                )}
              />
            ))}
          </>
        ) : (
          <p>Nothing to see here yet...</p>
        )}
      </ul>
    </GridWrapper>
  );

  return (
    <div className="mt-14 space-y-16 md:mt-16">
      <GridWrapper>
        <h1 className="mx-auto max-w-2xl text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
          <WaveText text={category ? `Articles about ${category}` : "Insightful & helpful content curated for you."} />
        </h1>
              <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-text-secondary">Notes and experiments on thoughtful interfaces, code and design.</p>
      </GridWrapper>

      {featuredPosts}
      <div>
        <CategorySelect categories={categories} currentCategory={category} counts={counts} />
        <BlogPostList posts={displayedPosts} />
      </div>

      <NewsletterSignUp
        title={
          category ? `Stay updated on ${category} articles` : "Stay updated"
        }
        description="Sign up to receive notifications about new blog posts, insights, and exclusive content directly in your inbox."
        buttonText="Get Notified"
      />
    </div>
  );
}
