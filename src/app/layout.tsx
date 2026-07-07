import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MIT Seminovos | Encontre o seminovo ideal para você",
  description: "Compre seu seminovo com procedência certificada, garantia e segurança.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
