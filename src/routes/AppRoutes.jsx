import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "../layout/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Services from "../pages/Services/Services";
import ContactUs from "../pages/ContactUs/ContactUs";
import ServiceDetails from "../pages/ServiceDetails/ServiceDetails";
import Experts from "../pages/Experts/Experts";
const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />} >
                    <Route path="/" element={<Home />} />
                    <Route path="/about-us" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/experts" element={<Experts />} />
                    <Route path="/services/:slug" element={<ServiceDetails />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default AppRoutes;