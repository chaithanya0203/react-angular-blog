import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Angular vs React - Pros and Cons",
  description: "Detailed comparison of Angular and React frameworks.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        <Header />
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
