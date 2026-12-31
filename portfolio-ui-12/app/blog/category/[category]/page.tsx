import type { Metadata } from "next";
import {
  extractUniqueBlogCategories,
  fetchAndSortBlogPosts,
} from "app/lib/utils";
import { NewsletterSignUp } from "@/app/components/NewsletterSignUp";
import { BlogPostList } from "@/app/components/BlogPostList";
import { CategorySelect } from "@/app/components/CategorySelect";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const category = (await params).category ?? "";
  const title = category ? `${category} Articles` : "Blog";
  return {
    title: title.charAt(0).toUpperCase() + title.slice(1),
    description: `Blog articles about ${category}. John Doe's Portfolio.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const allPublishedBlogPosts = fetchAndSortBlogPosts();
  const categories = Array.from(
    extractUniqueBlogCategories(allPublishedBlogPosts),
  );
  const counts = Object.fromEntries(categories.map((cat) => [cat.toLowerCase(), allPublishedBlogPosts.filter((post) => post.categories?.some((value) => value.toLowerCase() === cat.toLowerCase())).length]));
  counts.all = allPublishedBlogPosts.length;

  const category = (await params).category
    ? (await params).category.toLowerCase()
    : "";

  const categoryPosts = allPublishedBlogPosts.filter((post) => {
    return (
      Array.isArray(post.categories) &&
      post.categories.some(
        (cat) => typeof cat === "string" && cat.toLowerCase() === category,
      )
    );
  });

  return (
    <div className="mt-[100px] w-full space-y-[80px]">
      <h1 className="mx-auto max-w-2xl text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
        {`Articles about ${category || "Unknown Category"}`}
      </h1>

      <CategorySelect categories={categories} currentCategory={category} counts={counts} />

      <BlogPostList posts={categoryPosts} />
      <NewsletterSignUp
        title={`Stay updated on ${category} articles`}
        description={`Sign up to receive notifications about new blog posts, insights, and exclusive content directly in your inbox.`}
        buttonText="Get Notified"
      />
    </div>
  );
}
