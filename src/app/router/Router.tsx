import { Layout } from "../layout/Layout";
import { HomePage } from "../../pages/HomePage";
import { createBrowserRouter } from 'react-router-dom'
import { paths } from "../../utils/constants/constants";
import { AboutPage } from "../../pages/AboutPage";
import { ExpertisePage } from "../../pages/ExpertisePage";

export const router = createBrowserRouter ([
    {
        element: <Layout />,
        // errorElement: <div 
        children: [
            {
                path: paths.home,
                element: <HomePage />,
            },
            {
                path: paths.about,
                element: <AboutPage/>,
            },
            {
                path: paths.expertise,
                element: <ExpertisePage/>,
            }
        ],
    },
]);