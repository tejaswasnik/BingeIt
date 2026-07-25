import { createBrowserRouter } from "react-router";
import Homepage from "./features/homepage/pages/Homepage";
import Login from "./features/auth/Login/pages/Login";
import Register from "./features/auth/Register/pages/Register";
export const routes = createBrowserRouter([
  {
    path: "/home",
    element: <Homepage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

export default routes;
