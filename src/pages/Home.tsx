import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import {
  FileText,
  ArrowUpAZ,
  ArrowDownZA,
  ChevronRight,
  ChevronLeft,
  ListFilter,
  Search,
} from "lucide-react";
import { blogs } from "../services/data/blogs";

const ITEMS_PER_PAGE = 4;

const Home = () => {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  // collect categories dynamically
  const categories = ["All", ...new Set(blogs.map((b) => b.category))];

  // filter first
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  // sorting from query params
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sort === "asc") return a.title.localeCompare(b.title);
    if (sort === "desc") return b.title.localeCompare(a.title);
    return 0;
  });

  // pagination
  const totalPages = Math.ceil(sortedBlogs.length / ITEMS_PER_PAGE);

  const paginatedBlogs = sortedBlogs.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* ================= FILTER BAR ================= */}
      <div className="flex flex-wrap justify-between gap-4 items-center mb-6">
        <div className="flex items-center gap-2">
          <FileText className="w-7 h-7 text-indigo-600" />
          <h1 className="text-3xl font-bold">Blog Posts</h1>
        </div>

        {/* SEARCH */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search blogs..."
            className="pl-9 pr-4 py-2 border rounded w-full sm:w-64"
          />
        </div>

        {/* CATEGORY */}
        <div className="relative">
          <ListFilter className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="pl-9 pr-4 py-2 border rounded"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* SORT BUTTONS */}
        <div className="flex gap-3">
          <Link
            to="/?sort=asc"
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded"
          >
            <ArrowUpAZ className="w-4 h-4" />
            Sort Asc
          </Link>

          <Link
            to="/?sort=desc"
            className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded"
          >
            <ArrowDownZA className="w-4 h-4" />
            Sort Desc
          </Link>
        </div>
      </div>

      {/* ================= BLOG LIST ================= */}
      <div className="space-y-5">
        {paginatedBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="text-xl font-semibold mb-2">
              {blog.title}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              Category: {blog.category}
            </p>

            <p className="text-gray-600 mb-4">
              {blog.body.slice(0, 120)}...
            </p>

            <Link
              to={`/blog/${blog.id}`}
              className="inline-flex items-center gap-1 text-blue-600 font-medium"
            >
              View Details <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* ================= PAGINATION ================= */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 pt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="p-2 bg-gray-200 rounded disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-4 py-2 rounded ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="p-2 bg-gray-200 rounded disabled:opacity-50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
