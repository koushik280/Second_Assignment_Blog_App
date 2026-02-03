import { useParams, Link } from "react-router-dom";
import { User, FileText, ArrowLeft, ChevronRight } from "lucide-react";
import { blogs } from "../services/data/blogs";

const Author = () => {
  const { authorId } = useParams();

  const authorBlogs = blogs.filter((b) => b.authorId === Number(authorId));

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* BACK LINK */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blogs
      </Link>

      {/* HEADER */}
      <div className="flex items-center gap-3">
        <User className="w-7 h-7 text-indigo-600" />
        <h1 className="text-3xl font-bold">
          Posts by {authorBlogs[0]?.authorName}
        </h1>
      </div>

      {/* BLOG LIST */}
      <div className="grid sm:grid-cols-2 gap-6">
        {authorBlogs.map((blog) => (
          <div key={blog.id} className="bg-white shadow rounded-xl p-6">
            <div className="flex items-start gap-2 mb-2">
              <FileText className="w-5 h-5 text-indigo-500 mt-1" />
              <h3 className="text-lg font-semibold">{blog.title}</h3>
            </div>

            <Link
              to={`/blog/${blog.id}`}
              className="inline-flex items-center gap-1 text-blue-600 font-medium"
            >
              Read
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Author;
