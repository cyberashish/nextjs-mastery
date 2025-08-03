import { getBlog, getBlogsBySlug } from "@/lib/handlers";
import { notFound } from "next/navigation";

export const revalidate = 300;

export async function generateStaticParams() {
  const allBlogSlugs = await getBlogsBySlug();
  return allBlogSlugs.map((item:any) => ({
    slug:item.slug,
  }));
}

interface Params {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: Params) {
  const { slug } = await params;

  const blog:any = await getBlog(slug);

  if (!blog) return notFound();

  return (
    <>
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Blog Cover Image */}
        <div className="mb-10">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full max-h-[450px] object-cover rounded-xl shadow-md"
          />
        </div>

        {/* Blog Title */}
        <h1 className="text-4xl font-extrabold leading-tight mb-4">
          {blog.title}
        </h1>

        {/* Author & Date */}
        <div className="text-gray-500 text-sm mb-8">
          By <span className="font-medium text-gray-700">{blog.author}</span> ·{" "}
          <span>{blog.date}</span>
        </div>

        {/* Blog Description */}
        <article className="prose prose-lg max-w-none text-gray-800">
          <p>{blog.desc}</p>
        </article>
      </main>
    </>
  );
}
