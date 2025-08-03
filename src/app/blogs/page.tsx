
import { getAllBlogs } from "@/lib/handlers";
import Link from "next/link";

export const metadata = {
  title: "All blogs",
  description: "Here, we are delivering all sorts of blogs",
};

export const revalidate = 60 * 5;

export default async function BlogPage() {

  const blogs = await getAllBlogs();

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-20">
      <div className="flex items-center gap-2 justify-center mb-12">
      <h1 className="text-4xl font-bold text-center">
        Latest Blog Posts
      </h1>
      <Link href="/" className="py-2 px-4 rounded-md bg-blue-500 hover:bg-blue-600 text-white text-sm" >Go Back</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog: any) => (
          <div
            key={blog.id}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <Link href={`/blogs/${blog.slug}`} >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            </Link>
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">{blog.desc}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>By {blog.author}</span>
                <span>{blog.date}</span>
              </div>
              <Link
                href={`/blogs/${blog.slug}`}
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Read more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
