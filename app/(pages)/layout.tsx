import type { Metadata } from "next";
import "../globals.css";
import Navbar from "../navbar";
import Container from "../components/Container";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Container className="min-h-full flex flex-col bg-background">
      <Navbar />
      {children}
    </Container>
  );
}
