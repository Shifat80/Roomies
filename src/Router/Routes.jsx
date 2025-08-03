import { createBrowserRouter } from "react-router";  // Change from "react-router" to "react-router-dom"
import HomeLayout from "../components/layout/HomeLayout";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Hero from "../components/Hero";
import AllList from "../components/AllList";
import PrivateRoute from "../components/Context/PrivateRoute";
import MyList from "../components/MyList";
import AddtoFindRoommates from "../components/AddtoFindRoommates";
import Details from "../pages/Details";
import Error from "../pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "/",
        Component: Hero,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signup",
        Component: Signup,
      },
      {
        path: "/lists",
        Component: AllList,
      },
      {
        path: "/mylists",
        element: (
          <PrivateRoute>
            <MyList></MyList>
          </PrivateRoute>
        ),
      },
      {
        path: "/findroommates",
        element: (
          <PrivateRoute>
            <AddtoFindRoommates></AddtoFindRoommates>
          </PrivateRoute>
        ),
      },
      {
        path: "/details/:id",
       element: (
          <PrivateRoute>
            <Details></Details>
          </PrivateRoute>
        ),
      },
      {
        path:"/*",
        Component:Error,
      },
    ],
  },
]);

export default router;