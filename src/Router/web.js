import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeLayout from "../component/Home/HomeLayout";
import Cart from "../component/cart/Cart";
import Homes from "../component/Home/Homes";
import Login from "../component/account/Login";
import Register from "../component/account/Register";

const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeLayout />}>
                <Route index element={<Homes />} />
            </Route>

            <Route path="cart" element={<Cart />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

        </Routes>
    </BrowserRouter>
);

export default Router;
