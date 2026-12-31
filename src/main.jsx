import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import FrontPage from "./COMPONENTS/FrontPage";
import SecondHeader from "./COMPONENTS/SecondHeader";
import About from "./COMPONENTS/About";
import Contact from "./COMPONENTS/Contact";
import Error from "./COMPONENTS/Error";
import App from "./App";
import "./index.css";
import FoodDelivery from "./COMPONENTS/FoodDelivery";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <FrontPage />,
  },

  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/Restaurants",
        element: <FoodDelivery/>,
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/Contact",
        element: <Contact />,
      },
    ],
  },
  {
    path: "*",
    element: <Error />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={appRouter} />,
);
