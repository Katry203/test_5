import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home/Home";
import Layout from "./components/Layout/Layout";
import About from "./pages/About/About";
import Gallery from "./pages/Gallery/Gallery";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "/Home", element: <Home /> },
        { path: "/About", element: <About /> },
        { path: "/Gallery", element: <Gallery /> },
      ],
    },
  ]);
  return (
    <>
      {/* <h1 className="text-4xl text-blue-500 font-bold text-center mt-10 bg-red-700">
     Hello Tailwind + React + TS 🔥
    </h1> */}
      <RouterProvider router={router} />
    </>
  );
}
