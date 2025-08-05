import Footer from "../components/Footer";
import Sidebar from "./Sidebar";

function Layout({ children }) {
    return (
        <div>
            <Sidebar />
            <main>
                {children}
            </main>
            <Footer />
        </div>
    )
}
export default Layout