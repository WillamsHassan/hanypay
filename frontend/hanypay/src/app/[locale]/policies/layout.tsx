import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function PolicyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="pt-30 space-y-15">
            <Header />
            {children}
            <Footer />
        </div>
    );
}
