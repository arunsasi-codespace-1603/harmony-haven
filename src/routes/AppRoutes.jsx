import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "../layout/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />} >
                    <Route path="/" element={<Home />} />
                    <Route path="/about-us" element={<About />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default AppRoutes;