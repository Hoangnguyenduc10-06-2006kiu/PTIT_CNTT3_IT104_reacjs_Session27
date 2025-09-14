export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
}

export const posts: Post[] = [
  {
    id: 1,
    title: "React Router là gì?",
    excerpt: "Giới thiệu cơ bản về React Router...",
    content: "React Router là thư viện giúp điều hướng trong ứng dụng React. Nó hỗ trợ route động, nested routes, và nhiều tính năng mạnh mẽ."
  },
  {
    id: 2,
    title: "Nested Routes trong React Router",
    excerpt: "Cách sử dụng nested routes...",
    content: "Nested Routes cho phép bạn tổ chức cấu trúc trang theo dạng cây. Bên trong một route cha có thể có nhiều route con."
  },
  {
    id: 3,
    title: "Sử dụng useNavigate",
    excerpt: "Hook useNavigate để điều hướng...",
    content: "useNavigate là hook được cung cấp bởi React Router để chuyển hướng người dùng qua code thay vì Link."
  },
  {
    id: 4,
    title: "State và Props trong React",
    excerpt: "Phân biệt state và props...",
    content: "State là dữ liệu nội bộ của component, còn Props là dữ liệu truyền từ cha xuống con. Cả hai đều quan trọng để quản lý dữ liệu."
  },
  {
    id: 5,
    title: "Tailwind CSS trong React",
    excerpt: "Dùng Tailwind để style React app...",
    content: "Tailwind CSS là framework utility-first giúp viết CSS nhanh và gọn. Trong React, bạn có thể dùng className để áp dụng Tailwind."
  }
];
