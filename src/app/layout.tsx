import "./globals.css";

import AuthProvider from "@/components/SessionProvider";
import ThemeProvider from "@/components/ThemeProvider";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <html
      lang="en"
      suppressHydrationWarning
    >

      <body>

        <ThemeProvider>

          <AuthProvider>

            <Navbar />

            {children}

            <Footer />

          </AuthProvider>

        </ThemeProvider>

      </body>

    </html>

  );

}