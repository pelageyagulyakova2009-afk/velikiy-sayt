import type { Metadata } from "next";
import localFont from "next/font/local";
import ProgressProvider from "@/components/ProgressProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Pytholingo — учите Python как в Duolingo",
  description:
    "Интерактивные уроки Python: XP, streak, карта уроков и сюжетная игра с редактором кода",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
      >
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
