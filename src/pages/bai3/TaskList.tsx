import { Link } from "react-router-dom";
import { tasks } from "../bai3/Task";

function TaskList() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Danh sách công việc</h1>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li key={task.id} className="border p-3 rounded shadow">
            <h2 className="font-semibold">{task.title}</h2>
            <p className="text-gray-600">{task.description}</p>
            <Link
              to={`/task/${task.id}`}
              className="text-blue-500 "
            >
              Xem chi tiết
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
