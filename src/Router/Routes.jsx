import { createBrowserRouter } from "react-router-dom";
import AdminDashBoardLayout from "../Layout/AdminDashBoardLayout";
import NotFound from "../shared/NotFound";
import Home from "../pages/Home";
import RootLayout from "../Layout/RootLayout";
import Welcome from "../pages/Admin/dashboard/Welcome";
import { Users } from "lucide-react";
import AllUsers from "../pages/Admin/dashboard/AllUsers";
import UserDashBoardLayout from "../Layout/UserDashBoardLayout";

const router = createBrowserRouter([
    {
        path:'/',
        element: <RootLayout/>,
        errorElement:<NotFound/>,
        children:[
            {
                path: '/',
                element: <Home />
            }
        ]
    },
    {
        path:'/admin',
        element: <AdminDashBoardLayout/>,
        errorElement: <NotFound/>,
        children:[
            {
                path:'/admin',
                element:<Welcome/>
            },
            {
                path:'/admin/users',
                element:<AllUsers/>
            }
        ]
    },
    {
        path:'/user',
        element:<UserDashBoardLayout/>,
        errorElement:<NotFound/>,
        children:[
            {
                
            }
        ]
    }
])

export default router;