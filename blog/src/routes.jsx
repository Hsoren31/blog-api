import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Author from "./pages/Author";
import Home from "./pages/Home/Home";
import NotFoundPage from "./pages/NotFoundPage";
import Post from "./pages/Post/Post.jsx";
import Auth from "./pages/Auth/Auth.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "",
        index: true,
        element: <Home />,
      },
      {
        path: "/posts/:id",
        element: <Post />,
      },
      {
        path: "/:authorUsername",
        element: <Author />,
      },
      {
        path: "enter",
        element: <Auth />,
      },
    ],
  },
]);

export default router;
