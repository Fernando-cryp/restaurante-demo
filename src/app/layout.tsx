import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Big_Shoulders, Work_Sans } from "next/font/google";
import { negocio } from "@/content/negocio";
import "./globals.css";

const titulo = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-titulo",
  axes: ["opsz"],
});
const texto = Work_Sans({ subsets: ["latin"], variable: "--font-texto" });

const { cidade, bairro } = negocio.endereco;
const tituloPagina = `${negocio.nome} | Cardápio e pedidos pelo WhatsApp em ${bairro}, ${cidade}`;

export const metadata: Metadata = {
  metadataBase: new URL(negocio.siteUrl),
  title: tituloPagina,
  description: negocio.descricao,
  alternates: { canonical: "/" },
  openGraph: {
    title: tituloPagina,
    description: negocio.descricao,
    url: "/",
    siteName: negocio.nome,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: tituloPagina,
    description: negocio.descricao,
  },
};

export const viewport: Viewport = {
  themeColor: negocio.cores.escuro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const cores = {
    "--cor-principal": negocio.cores.principal,
    "--cor-destaque": negocio.cores.destaque,
    "--cor-escuro": negocio.cores.escuro,
  } as CSSProperties;

  return (
    <html
      lang="pt-BR"
      style={cores}
      className={`${titulo.variable} ${texto.variable} antialiased`}
    >
      <body className="min-h-full font-sans text-base leading-relaxed">
        {children}
      </body>
    </html>
  );
}
