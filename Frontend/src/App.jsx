import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router";
import Rootlayout from "./components/Rootlayout";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from './components/Register'
import AddArticle from './components/AddArticle';
import AuthorProfile from './components/AuthorProfile';
import UserProfile from './components/UserProfile';
import {Toaster} from 'react-hot-toast'
import { userAuth } from './stores/userAuth';
import { useEffect } from 'react';

function App() {
  const checkAuth = userAuth((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, []);

  //routing configuration
  const routingObj = createBrowserRouter([
    {
      path: "/",
      element: <Rootlayout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "register",
          element: <Register />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "userprofile",
          element: <UserProfile />,
        },
        {
          path: "authorprofile",
          element: <AuthorProfile />,
        },
        {
          path: "addArticle",
          element: <AddArticle />,
        },
    ]

  }
])
   return <>
   <RouterProvider router={routingObj} />
   <Toaster position='top-center' />
   </>;}
    
export default App
