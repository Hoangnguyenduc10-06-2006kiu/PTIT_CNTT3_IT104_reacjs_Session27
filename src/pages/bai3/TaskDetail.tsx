import { useParams, useNavigate } from "react-router-dom";
import { tasks } from "../bai3/Task";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return <h2 className="text-red-500">Không tìm thấy công việc!</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="font-bold">{task.title}</h1>
      <p className="mt-2">{task.description}</p>
      <button
        onClick={() => navigate(-1)}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Quay lại
      </button>
    </div>
  );
}

export default TaskDetail;
