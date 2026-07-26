import { createBrowserRouter } from "react-router";
import Homepage from "./features/homepage/pages/Homepage";
import Login from "./features/auth/Login/pages/Login";
import Register from "./features/auth/Register/pages/Register";
import MovieDetails from "./features/MovieDetails/pages/MovieDetails";
import SeriesDetails from "./features/SeriesDetails/pages/SeriesDetails";
import MoviesPage from "./features/MoviesPage/pages/MoviesPage";
export const routes = createBrowserRouter([
  {
    path: "/movies",
    element: <MoviesPage />,
  },
  {
    path: "/",
    element: <Homepage />,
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
    path: "/movie/:id",
    element: <MovieDetails />,
  },
  {
    path: "/series/:id",
    element: <SeriesDetails />,
  },
]);

export default routes;
