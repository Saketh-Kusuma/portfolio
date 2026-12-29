import Container from "../components/Container";

export default function PagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Container className="min-h-full flex flex-col bg-background">
      {children}
    </Container>
  );
}
