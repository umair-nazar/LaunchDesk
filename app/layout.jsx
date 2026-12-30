import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { ThemeProvider } from "../app/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LaunchDesk",
  description: "Freelance Business Management Workspace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
            <Sidebar />

            <div className="flex min-w-0 flex-1 flex-col">
              <Header
                title="Welcome Back!"
                description="Manage your freelance business."
              />

              <main className="flex-1 p-8">
                {children}
              </main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}