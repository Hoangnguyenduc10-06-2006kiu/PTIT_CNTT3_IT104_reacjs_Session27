import { Link, Outlet } from "react-router-dom";

function BlogLayout() {
  return (
    <div className="flex h-screen">
      <div className="w-60 bg-gray-200 p-4">
        <h2 className="text-lg font-bold mb-4">My Blog</h2>
        <ul className="space-y-2">
          <li>
            <Link to="/blog/posts" className="block px-2 py-1 rounded">
              Posts
            </Link>
          </li>
        </ul>
      </div>

      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
}

export default BlogLayout;
