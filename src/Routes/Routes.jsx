import { createBrowserRouter, RouterProvider } from 'react-router'

import Home from '../Pages/Home'
import Products from '../Pages/Products'
import MainLayout from '../Layouts/MainLayout'
import ErrorPage from '../Pages/ErrorPage';
import Wishlist from '../Pages/Wishlist';
import ProductDetails from '../Pages/ProductDetails';

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <h1>Loading</h1>,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "/products",
                Component: Products,
            },
            {
                path: "/wishlist",
                Component: Wishlist,
            },
            {
                path: "/product/:id",
                Component: ProductDetails
            },
        ],
    },
]);

export default router