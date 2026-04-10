import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Background from "@/components/Background/Background";

import "../styles/globals.css";
import "../styles/variables.css";
import "../styles/theme.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* BACKGROUND */}
        <Background />

        {/* CONTENT ABOVE BACKGROUND */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <Header />

          <main>{children}</main>

          <Footer />
        </div>
      </body>
    </html>
  );
}