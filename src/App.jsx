import { createBrowserRouter, redirect, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import Profile from "./pages/Profile.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";
import NotFound from "./pages/NotFound.jsx";
import { getToken } from "./services/api.js";

// لو مفيش توكن يوديه على صفحة الـ login
function protectedLoader() {
  if (!getToken()) {
    return redirect("/login");
  }
  return null;
}

// لو هو أصلا مسجل دخول مايدخلش صفحة login/register
function guestLoader() {
  if (getToken()) {
    return redirect("/");
  }
  return null;
}

const router = createBrowserRouter([
  { path: "/register", element: <Register />, loader: guestLoader },
  { path: "/login", element: <Login />, loader: guestLoader },
  {
    path: "/",
    element: <Layout />,
    loader: protectedLoader,
    children: [
      { index: true, element: <Home /> },
      { path: "posts/:postId", element: <PostDetails /> },
      { path: "profile", element: <Profile /> },
      { path: "change-password", element: <ChangePassword /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
