import { NavLink, Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* NAVBAR */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* LOGO */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-indigo-600"
          >
            Blogify
          </NavLink>

          {/* LINKS */}
          <div className="space-x-6">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 pb-1"
                  : "text-gray-600 hover:text-indigo-600"
              }
            >
              Home
            </NavLink>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="flex-1 px-6 py-10">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t text-center py-4 text-gray-500">
        © 2026 Blog App
      </footer>
    </div>
  );
};

export default MainLayout;
