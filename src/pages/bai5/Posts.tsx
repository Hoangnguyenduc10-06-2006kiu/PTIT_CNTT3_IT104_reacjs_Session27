import { Link } from "react-router-dom";
import { posts } from "../bai5/Post";

function Posts() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Danh sách bài viết</h1>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id} className="border p-3 rounded">
            <Link to={`/blog/posts/${post.id}`} className="text-blue-600 ">
              {post.title}
            </Link>
            <p className="text-gray-600">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
