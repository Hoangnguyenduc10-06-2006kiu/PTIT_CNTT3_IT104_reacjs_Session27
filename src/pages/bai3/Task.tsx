export interface Task {
  id: number;
  title: string;
  description: string;
}

export const tasks: Task[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với dynamic routes và useNavigate",
  },
  {
    id: 2,
    title: "Học Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành app",
    description: "Build code, kiểm tra và nộp link GitHub",
  },
];
