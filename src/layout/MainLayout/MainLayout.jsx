import { Outlet } from "react-router";
import Navigation from "../../components/ui/Navigation/Navigation";
import Footer from "../../components/ui/Footer/Footer";
const MainLayout = () => {
    return (
        <div className="page-holder">
            <Navigation />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
export default MainLayout;