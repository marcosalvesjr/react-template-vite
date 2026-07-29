import { createBrowserRouter } from "react-router-dom";
import Home from "../features/home/routes/Home";
import User from "../features/user/routes/User";
import MainLayout from "@/components/Layout/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/user",
        Component: User,
      },
    ],
  },
]);
