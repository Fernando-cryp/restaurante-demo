"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { negocio } from "@/content/negocio";

/** Mostra na demonstração como fica o QR Code de cada mesa. No site real, os QR Codes são entregues impressos. */
export function QrMesas() {
  const [mesa, setMesa] = useState(5);
  const [svg, setSvg] = useState("");
  const [visivel, setVisivel] = useState(true);
  const link = `${negocio.siteUrl}/?mesa=${mesa}`;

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

  if (!visivel || !negocio.demonstracao) return null;

  return (
    <section
      id="mesas"
      aria-labelledby="t-mesas"
      className="px-4 py-12 sm:px-[5vw]"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="t-mesas" className="text-[clamp(36px,5vw,52px)]">
          QR Code para as mesas
        </h2>
        <p className="mt-2 max-w-[60ch]">
          Cada mesa recebe um QR Code. O cliente aponta a câmera, abre o
          cardápio, e o pedido chega no WhatsApp com o número da mesa.
        </p>
        <div className="mt-4 grid items-center gap-5 rounded-2xl border border-linha bg-papel p-5 sm:grid-cols-[auto_1fr]">
          <div
            className="size-40 rounded-lg bg-white p-2 [&_svg]:size-full"
            role="img"
            aria-label={`QR Code da mesa ${mesa}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <div>
            <label className="flex max-w-40 flex-col gap-1 text-sm font-medium">
              Número da mesa
              <input
                type="number"
                min={1}
                max={99}
                value={mesa}
                onChange={(e) =>
                  setMesa(Math.max(1, Number(e.target.value) || 1))
                }
                className="rounded-lg border border-linha bg-kraft p-3 text-base"
              />
            </label>
            <p className="mt-3 text-sm break-all text-suave">
              Link da mesa {mesa}: {link}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
