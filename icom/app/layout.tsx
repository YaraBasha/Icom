import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My App",
  description: "Next.js + Tailwind v4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        
        <Toaster
          position="top-center"
          toastOptions={{
            // DEFAULT STYLING FOR ALL TOASTS
            style: {
              background: "#fff",
              color: "#333",
              borderRadius: "10px",
              padding: "12px 16px",
              border: "1px solid #ddd",
            },

            success: {
              style: {
                background: "#d1fae5",
                color: "#065f46",
                border: "1px solid #10b981",
                fontWeight: "600",
              },
              iconTheme: {
                primary: "#059669",
                secondary: "white",
              },
            },

            error: {
              style: {
                background: "#fee2e2",
                color: "#991b1b",
                border: "1px solid #ef4444",
                fontWeight: "600",
              },
              iconTheme: {
                primary: "#dc2626",
                secondary: "white",
              },
            },
          }}
        />


        {children}</body>
    </html>
  );
}


