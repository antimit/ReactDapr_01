import { lazy, Suspense } from "react";
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Spinner from './components/Spinner';
import { Outlet } from "react-router-dom";
import AllProjectsPage from "./pages/AllProjectsPage";


const MainLayout = lazy(() => import("./pages/MainLayout"));
const Home = lazy(() => import("./pages/Home"));
const ProjectPage = lazy(()=>import ("./pages/ProjectPage"));
const ProjectDetailsPage = lazy(() => import ("./pages/ProjectDetailsPage"))
const ProjectDeletePage = lazy (()=> import ("./pages/DeleteProjectPage"))
const EditProjectPage = lazy (()=>import ("./pages/EditProjectPage"))
const SignUpPage = lazy (() => import ("./pages/SignUpPage"))





export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<Spinner />}>
        <MainLayout/>
       
      </Suspense>
    ),
    errorElement: (
      <Suspense fallback={<Spinner />}>
        <h1>Error</h1>
      </Suspense>
    ),
      
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Spinner />}>
            <Home/>
          </Suspense>
        ),
      },
      {
        path: "project",
        element: (
          <Suspense fallback={<Spinner />}>
            
             <ProjectDetailsPage/>
           
          </Suspense>
        ),
      },
      {
        path: "projects",
        element: (
          <Suspense fallback={<Spinner />}>
            
            <AllProjectsPage/>
           
          </Suspense>
        ),
      },
      { 
        path: "projects/deleteProject",
        element : (
          <Suspense fallback={<Spinner/>}>
            <ProjectDeletePage/>
          </Suspense>
        ),
      },

      {
        path: "projects/editProject/:id",
        element : (
          <Suspense fallback={<Spinner/>}>
            <EditProjectPage/>
          </Suspense>
        ),
      },

      {
        path: "SignUp",
        element : (
          <Suspense fallback={<Spinner/>}>
            <SignUpPage/>
          </Suspense>
        ),
      },

    

      
     
    ],
  },
]);



