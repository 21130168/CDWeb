import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeLayout from "../component/Home/HomeLayout";
import Cart from "../component/cart/Cart";
import Homes from "../component/Home/Homes";
import Login from "../component/account/Login";
import Register from "../component/account/Register";
import SidebarAdmin from "../component/admin/SidebarAdmin";
import UserAdmin from "../component/admin/userAdmin";
import ProductDetails from "../component/ProductDetail/ProductDetails";
import React from "react";
import Search from "../component/search/search";
import ProductAdmin from "../component/admin/productAdmin";



const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeLayout />}>
                <Route index element={<Homes />} />
            </Route>

            <Route path="cart" element={<Cart />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            {/*<Route index element={<ProductDetail />} />*/}
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="productdetails" element={<ProductDetails/>} />
            {/*<Route index element={<ProductDetail />} />*/}
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="search" element={<Search/>}/>
            <Route path="productdetails" element={<ProductDetails/>} />
            <Route path="admin" element={<SidebarAdmin/>} />
            <Route path="useradmin" element={<UserAdmin/>} />
            <Route path="productadmin" element={<ProductAdmin/>} />


        </Routes>
    </BrowserRouter>
);

export default Router;
