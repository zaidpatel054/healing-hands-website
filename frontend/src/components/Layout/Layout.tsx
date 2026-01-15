import Header from "../Header/Header.tsx";
import Footer from "../Footer/Footer.tsx";

export default function Layout({ children }: any) {
    return (
        <div className="min-h-screen bg-white text-gray-800">
            <Header />
            <main className="p-6">{children}</main>
           <Footer />
        </div>
    );
}