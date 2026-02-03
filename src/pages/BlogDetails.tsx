import { useParams, Link } from "react-router-dom";
import {
  User,
  ArrowLeft,
  FileText,
} from "lucide-react";
import { blogs } from "../services/data/blogs";

const BlogDetails = () => {
  const { id } = useParams();

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog)
    return (
      <p className="text-center text-red-500">
        Blog not found
      </p>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow space-y-6">
      {/* BACK LINK */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blogs
      </Link>

      {/* TITLE */}
      <div className="flex items-center gap-3">
        <FileText className="w-6 h-6 text-indigo-600" />
        <h1 className="text-3xl font-bold">
          {blog.title}
        </h1>
      </div>

      {/* CONTENT */}
      <p className="text-gray-700 leading-relaxed">
        {blog.body}
      </p>

      {/* AUTHOR LINK */}
      <Link
        to={`/author/${blog.authorId}`}
        className="inline-flex items-center gap-2 text-indigo-600 font-medium"
      >
        <User className="w-5 h-5" />
        {blog.authorName}
      </Link>
    </div>
  );
};

export default BlogDetails;
