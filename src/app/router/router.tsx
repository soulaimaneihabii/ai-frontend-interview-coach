import { createBrowserRouter } from "react-router-dom";


import MainLayout from "../layouts/Mainlayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../router/ProtectedRoute";
// Pages
import LoginPage from "../../pages/Login/LoginPage";
import RegisterPage from "../../pages/Login/RegisterPage";
import Profilepage from "../../pages/Login/Profile";
// Dashboard pages
import Dashboardpage from "../../pages/Dashboard-page/Dashboard";
import InterviewPage from "../../pages/Dashboard-page/Interview";
import Historypage from "../../pages/Dashboard-page/History";
// Landing page
import LandingPage from "../../pages/Landing-Page/LandingPage";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [{ path: "/", element: <LandingPage /> }],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
  {
    // ProtectedRoute wraps DashboardLayout — unauthenticated users get redirected
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "/dashboard", element: <Dashboardpage/> },
          { path: "/interview", element: <InterviewPage /> },
          { path: "/history", element: <Historypage/> },
          { path: "/profile", element: <Profilepage/> },
        ],
      },
    ],
  },
]);