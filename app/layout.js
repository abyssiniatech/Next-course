
import "./globals.css";
export const metadata = {
  title: "Revise ",
  description: "Next.js 15 + Tailwind CSS Blog Example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
     
        <main className="w-full max-w-6xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
