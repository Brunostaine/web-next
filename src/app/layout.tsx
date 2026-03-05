import { Header } from "@/components/header";
import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  // Título padrão do site
  title: {
    default: "Projeto Base NextJS",
    template: "%s | Projeto Base NextJS", // permite alterar o título por página
  },

  // Descrição geral do site (SEO)
  description: "Projeto base desenvolvido com Next.js para estudos e aplicações modernas",

  // Palavras-chave para mecanismos de busca
  keywords: [
    "Next.js",
    "React",
    "Desenvolvimento Web",
    "Frontend",
    "JavaScript",
  ],

  // Autor do site
  authors: [{ name: "Bruno" }],

  // URL base do site (importante para gerar links completos nas redes sociais)
  metadataBase: new URL("https://seusite.com"),

  // Configuração de compartilhamento social (Open Graph)
  openGraph: {
    title: "Projeto Base NextJS", // título quando compartilhar o link
    description: "Projeto base desenvolvido com Next.js", // descrição do compartilhamento
    url: "https://seusite.com", // link da página
    siteName: "Projeto Base NextJS", // nome do site
    images: [
      {
        url: "/preview.png", // imagem usada quando alguém compartilhar o link
        width: 1200,
        height: 630,
        alt: "Preview do Projeto NextJS",
      },
    ],
    locale: "pt_BR", // idioma
    type: "website", // tipo de conteúdo
  },

  // Configuração específica para Twitter
  twitter: {
    card: "summary_large_image", // tipo de card no twitter
    title: "Projeto Base NextJS",
    description: "Projeto base desenvolvido com Next.js",
    images: ["/preview.png"], // imagem que aparece no compartilhamento
  },

  // Ícones do site (favicon)
  icons: {
    icon: "/favicon.ico", // ícone da aba do navegador
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png", // ícone para dispositivos Apple
  },

  // Configuração de indexação para robôs de busca
  robots: {
    index: true, // permite que a página apareça no Google
    follow: true, // permite que o robô siga os links da página
    nocache: false, // permite cache da página

    googleBot: {
      index: true, // permite indexação pelo Google
      follow: true, // permite seguir links
      "max-video-preview": -1, // sem limite de preview de vídeo
      "max-image-preview": "large", // permite imagens grandes no resultado
      "max-snippet": -1, // sem limite de texto no snippet do Google
    },
  },

  // Define página canonical (evita conteúdo duplicado)
  alternates: {
    canonical: "https://seusite.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
