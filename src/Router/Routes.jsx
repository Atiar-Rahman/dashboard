import { createBrowserRouter } from "react-router-dom";
import AdminDashBoardLayout from "../Layout/AdminDashBoardLayout";
import NotFound from "../shared/NotFound";
import Home from "../pages/Admin/Home";

const router = createBrowserRouter([
    {
        path:'/',
        element: <AdminDashBoardLayout/>,
        errorElement: <NotFound/>,
        children:[
            {
                path:'/',
                element:<Home/>
            }
        ]
    }
])

export default router;