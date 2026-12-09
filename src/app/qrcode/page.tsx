import type { Metadata } from "next";
import { QrMesas } from "@/components/QrMesas";
import { negocio } from "@/content/negocio";

/** Página do dono do restaurante para gerar e baixar QR Codes. Fora do Google. */
export const metadata: Metadata = {
  title: `QR Code de pedidos | ${negocio.nome}`,
  robots: { index: false, follow: false },
};

export default function PaginaQrCode() {
  return (
    <main className="min-h-svh">
      <h1 className="sr-only">QR Code de pedidos</h1>
      <QrMesas sempre />
    </main>
  );
}
