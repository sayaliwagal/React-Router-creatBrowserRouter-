import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Contact from './Pages/Contact.jsx';
import ErrorComp from './Pages/ErrorComp.jsx';
import Layout from './Pages/Layout.jsx';

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorComp />,
      children: 
      [ 
     {
      path:"",
      element: <Home />
    },
    {
      path:"/about",
      element: <About />
    },
    {
      path:"/contact",
      element: <Contact />
    }]
    },
  
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
