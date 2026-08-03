import "./globals.css";
import { Toaster } from "sonner";
import { Fraunces, DM_Sans } from "next/font/google";
import AuthQuard from "@/components/user/AuthQuard";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "700"],
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <AuthQuard>{children}</AuthQuard>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
