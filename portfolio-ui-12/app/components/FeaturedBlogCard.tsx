import Link from "next/link";
import clsx from "clsx";
import { getBlogCover } from "../lib/blog-cover";

type FeaturedBlogCardProps = {
  slug: string;
  imageName: string;
  title: string;
  summary: string;
  className?: string;
};

export function FeaturedBlogCard({
  slug,
  imageName,
  title,
  summary,
  className,
}: FeaturedBlogCardProps) {
  const cover = getBlogCover(imageName);
  return (
    <li
      className={clsx(
        "showcase-card z-50 flex h-full flex-col rounded-3xl border border-border-primary bg-bg-primary p-2",
        className,
      )}
    >
      <Link
        className="flex h-full flex-col rounded-2xl"
        href={`/blog/${slug}`}
        prefetch={true}
      >
        {cover ? <div className="showcase-image-frame h-[280px] overflow-hidden rounded-2xl md:h-[225px]"><img
          src={cover}
          alt=""
          className="showcase-image h-full w-full object-cover"
        /></div> : <div aria-hidden="true" className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-indigo-500 md:h-[225px]" />}
        <div className="my-4 flex w-full flex-grow flex-col space-y-4 text-balance px-4">
          <h2 className="text-lg font-medium leading-7 tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="flex-grow leading-7 text-text-secondary">{summary}</p>
        </div>
      </Link>
    </li>
  );
}
