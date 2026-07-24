import { createBrowserRouter } from "react-router";
import Homepage from "./features/homepage/pages/Homepage";
export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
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
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/movies",
    element: <Movies />,
  },
  {
    path: "/shows",
    element: <Shows />,
  },
  {
    path: "/watchlist",
    element: <Watchlist />,
  }
]);
