import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeLayout from "../component/Home/HomeLayout";

const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeLayout />}>
            </Route>

        </Routes>
    </BrowserRouter>
);

export default Router;
