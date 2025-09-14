import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/bai1/Home";
import About from "../pages/bai1/About";
import Contact from "../pages/bai1/Contact";

import ProductList from "../pages/bai2/ProductList";
import ProductDetail from "../pages/bai2/ProductDetail";

import TaskList from "../pages/bai3/TaskList";
import TaskDetail from "../pages/bai3/TaskDetail";

import ProductListEx4 from "../pages/bai4/ProductListEx4";


import BlogLayout from "../pages/bai5/BlogLayout";
import Posts from "../pages/bai5/Posts";
import PostDetail from "../pages/bai5/PostDetail";


import HomeEx7 from "../pages/bai7/HomeEx7";
import AboutEx7 from "../pages/bai7/AboutEx7";
import NotFound from "../pages/bai7/NotFound";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
    ],
  },

   {
    path: "/products",
    element: <ProductList />,
  },
  {
    path: "/products/:id",
    element: <ProductDetail />,
  },

  {
    path: "/",
    element: <TaskList />,
  },
  {
    path: "/task/:id",
    element: <TaskDetail />,
  },


  {
    path: "/products",
    element: <ProductListEx4 />,
  },

  {
    path: "/blog",
    element: <BlogLayout />,
    children: [
      {
        path: "posts",
        element: <Posts />,
      },
      {
        path: "posts/:id",
        element: <PostDetail />,
      },
    ],
  },

   {
    path: "/",
    element: <HomeEx7 />,
  },
  {
    path: "/about",
    element: <AboutEx7 />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
