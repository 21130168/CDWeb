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
import ProductListDefaultPage from "../component/ListProduct";
import ProductList from "../component/ListProduct/ProductList";
import Nike from "../component/ListProduct/Sidebar/Nike";
import Adidas from "../component/ListProduct/Sidebar/Adidas";
import Lacoste from "../component/ListProduct/Sidebar/Lacoste";
import Puma from "../component/ListProduct/Sidebar/Puma";
import ProductDetail from "../component/ListProduct/ProductDetail";
import AboutPage from "../component/Policy/AboutPage";
import Warranty from "../component/Policy/Warranty";
import Security from "../component/Policy/Security";
import Rules from "../component/Policy/Rules";
import FilterPage from "../FilterPage/FilterPage";
import CategoryAdmin from "../component/admin/categoryAdmin";
import Comment from "../component/ProductDetail/Comment";
import Paginations from "../component/Navigation/Paginations";
import HomeAdmin from "../component/admin/HomeAdmin";
import ProtectedRoute from "./protectedRoute";
import AccountInfo from "../component/account/AccountInfo";
import ForgotPassword from "../component/account/ForgotPassword/ForgotPassword";
import ResetPasswordPage from "../component/account/ForgotPassword/ResetPassword";


const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeLayout />}>
                <Route index element={<Homes />} />
            </Route>
            <Route path="/list-product" element={<ProductListDefaultPage />}>
                <Route index element={<ProductList />} />
                <Route path="nike" element={<Nike />} />
                <Route path="adidas" element={<Adidas />} />
                <Route path="lacoste" element={<Lacoste />} />
                <Route path="puma" element={<Puma />} />
            </Route>
            <Route path="cart" element={<Cart />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route index element={<ProductDetail />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="productdetails" element={<ProductDetails/>} />
            <Route index element={<ProductDetail />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="search" element={<Search/>}/>
            <Route path="productdetails" element={<ProductDetails/>} />
            <Route path="admin" element={<HomeAdmin/>} />
            {/*<Route*/}
            {/*    path="/useradmin"*/}
            {/*    element={<ProtectedRoute element={HomeAdmin} rolesAllowed={["ADMIN"]} />}*/}
            {/*/>*/}
            <Route path="useradmin" element={<UserAdmin/>} />
            {/*<Route*/}
            {/*    path="/useradmin"*/}
            {/*    element={<ProtectedRoute element={UserAdmin} rolesAllowed={["ADMIN"]} />}*/}
            {/*/>*/}

            <Route path="productadmin" element={<ProductAdmin/>} />
            {/*<Route*/}
            {/*    path="/useradmin"*/}
            {/*    element={<ProtectedRoute element={ProductAdmin} rolesAllowed={["ADMIN"]} />}*/}
            {/*/>*/}

            <Route path="categoryadmin" element={<CategoryAdmin/>} />
            {/*<Route*/}
            {/*    path="/useradmin"*/}
            {/*    element={<ProtectedRoute element={CategoryAdmin} rolesAllowed={["ADMIN"]} />}*/}
            {/*/>*/}
            {/*<Route path="admin" element={<HomeAdmin/>} />*/}
            <Route
                path="/admin"
                element={<ProtectedRoute element={HomeAdmin} rolesAllowed={["ADMIN"]} />}
            />
            {/*<Route path="useradmin" element={<UserAdmin/>} />*/}
            <Route
                path="/useradmin"
                element={<ProtectedRoute element={UserAdmin} rolesAllowed={["ADMIN"]} />}
            />

            {/*<Route path="productadmin" element={<ProductAdmin/>} />*/}
            <Route
                path="/productadmin"
                element={<ProtectedRoute element={ProductAdmin} rolesAllowed={["ADMIN"]} />}
            />

            {/*<Route path="categoryadmin" element={<CategoryAdmin/>} />*/}
            <Route
                path="/categoryadmin"
                element={<ProtectedRoute element={CategoryAdmin} rolesAllowed={["ADMIN"]} />}
            />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:username" element={<ResetPasswordPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="warranty" element={<Warranty />} />
            <Route path="security" element={<Security/>} />
            <Route path="rules" element={<Rules/>} />
            <Route path="filter" element={<FilterPage/>}/>
            <Route path="comment" element={<Comment/>}/>
            <Route path="paginations" element={<Paginations/>}/>
            <Route path="accountInfo" element={<AccountInfo/>}/>



        </Routes>
    </BrowserRouter>
);

export default Router;
