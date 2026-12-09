"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { negocio } from "@/content/negocio";
import { linkWhatsApp } from "@/lib/whatsapp";

type Destino = "whatsapp" | "cardapio";

/**
 * Gerador de QR Code para imprimir.
 * - "whatsapp": abre o WhatsApp do restaurante com a mensagem de pedido já escrita.
 * - "cardapio": abre o cardápio do site com o número da mesa; o pedido sai pronto no WhatsApp.
 * Aparece na demonstração e sempre na página /qrcode (fora do Google).
 */
export function QrMesas({ sempre = false }: { sempre?: boolean }) {
  const [destino, setDestino] = useState<Destino>("whatsapp");
  const [mesa, setMesa] = useState("");
  const [svg, setSvg] = useState("");
  const [visivel, setVisivel] = useState(true);

  const mensagem = `Olá, ${negocio.nome}! Quero fazer um pedido${mesa ? ` (mesa ${mesa})` : ""}.`;
  const link =
    destino === "whatsapp"
      ? linkWhatsApp(negocio.whatsapp, mensagem)
      : `${negocio.siteUrl}/${mesa ? `?mesa=${mesa}` : ""}`;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única da URL
    setVisivel(!new URLSearchParams(window.location.search).has("mesa"));
  }, []);

  useEffect(() => {
    QRCode.toString(link, {
      type: "svg",
      margin: 1,
      color: { dark: negocio.cores.escuro, light: "#ffffff" },
    })
      .then(setSvg)
      .catch(() => setSvg(""));
  }, [link]);

  const baixar = async () => {
    const png = await QRCode.toDataURL(link, {
      width: 1024,
      margin: 2,
      color: { dark: negocio.cores.escuro, light: "#ffffff" },
    });
    const a = document.createElement("a");
    a.href = png;
    a.download = `qrcode-${destino}${mesa ? `-mesa-${mesa}` : ""}.png`;
    a.click();
  };

  if (!sempre && (!visivel || !negocio.demonstracao)) return null;

  const opcoes: { id: Destino; rotulo: string; texto: string }[] = [
    {
      id: "whatsapp",
      rotulo: "Direto no WhatsApp",
      texto:
        "O cliente aponta a câmera e o WhatsApp do restaurante abre com a mensagem de pedido já escrita. Ideal para balcão, panfleto, cartão e embalagem.",
    },
    {
      id: "cardapio",
      rotulo: "Cardápio com pedido",
      texto:
        "Abre o cardápio do site. O cliente escolhe os itens e o pedido chega pronto no WhatsApp, com itens, total e número da mesa.",
    },
  ];

  return (
    <section
      id="mesas"
      aria-labelledby="t-mesas"
      className="px-4 py-12 sm:px-[5vw]"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="t-mesas" className="text-[clamp(36px,5vw,52px)]">
          QR Code para pedidos
        </h2>
        <div
          role="group"
          aria-label="Para onde o QR Code leva"
          className="mt-4 flex flex-wrap gap-2"
        >
          {opcoes.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={destino === o.id}
              onClick={() => setDestino(o.id)}
              className={`min-h-11 rounded-full border px-5 font-medium ${destino === o.id ? "border-tinta bg-tinta text-kraft" : "border-linha bg-papel"}`}
            >
              {o.rotulo}
            </button>
          ))}
        </div>
        <p className="mt-3 max-w-[60ch]">
          {opcoes.find((o) => o.id === destino)?.texto}
        </p>
        <div className="mt-4 grid items-center gap-5 rounded-2xl border border-linha bg-papel p-5 sm:grid-cols-[auto_1fr]">
          <div
            className="size-48 rounded-lg bg-white p-2 [&_svg]:size-full"
            role="img"
            aria-label={`QR Code ${destino === "whatsapp" ? "do WhatsApp" : "do cardápio"}${mesa ? ` da mesa ${mesa}` : ""}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <div>
            <label className="flex max-w-48 flex-col gap-1 text-sm font-medium">
              Número da mesa (opcional)
              <input
                type="number"
                min={1}
                max={999}
                inputMode="numeric"
                value={mesa}
                onChange={(e) => setMesa(e.target.value.replace(/\D/g, ""))}
                className="rounded-lg border border-linha bg-kraft p-3 text-base"
              />
            </label>
            {destino === "whatsapp" && (
              <p className="mt-3 text-sm text-suave">Mensagem: “{mensagem}”</p>
            )}
            <p className="mt-2 text-sm break-all text-suave">Link: {link}</p>
            <button
              type="button"
              onClick={baixar}
              className="mt-4 min-h-11 rounded-full bg-principal px-6 font-bold text-white"
            >
              Baixar QR Code (PNG)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
