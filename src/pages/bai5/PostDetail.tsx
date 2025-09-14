import { useParams } from "react-router-dom";
import { posts } from "../bai5/Post";

function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <p className="text-red-500">Bài viết không tồn tại.</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700">{post.content}</p>
    </div>
  );
}

export default PostDetail;
