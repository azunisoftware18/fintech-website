
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function PublicLayout({ children }) {
    return (
        <div className="relative isolate flex min-h-screen w-full flex-col overflow-x-clip bg-[#F8FAFC] text-[#151D35] antialiased">

            {/* Global Gradient Background */}
            <div
                className="pointer-events-none fixed inset-0 -z-10"
                style={{
                    background: `
        radial-gradient(
            ellipse at 5% 10%,
            rgba(191, 219, 254, 0.55),
            transparent 42%
        ),
        radial-gradient(
            ellipse at 95% 20%,
            rgba(216, 180, 254, 0.45),
            transparent 45%
        ),
        linear-gradient(
            115deg,
            #FFF8EF 0%,
            #F8FAFC 48%,
            #F3E8FF 100%
        )
    `,
                }}
            />

            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="relative flex-1 w-full">
                {children}
            </main>

            {/* Footer */}
            <Footer />

        </div>
    );
}
