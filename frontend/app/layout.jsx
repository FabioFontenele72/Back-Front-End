import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Projeto integrado: Express + Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
