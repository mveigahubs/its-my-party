"use client";

import html2canvas from "html2canvas";

/** Capture invite card at high resolution, output 1080×1080 PNG (Instagram-ready). */
export async function downloadInviteCard(element: HTMLElement) {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: null,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const out = document.createElement("canvas");
  out.width = 1080;
  out.height = 1080;
  const ctx = out.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, 1080, 1080);

  const scale = Math.min(1080 / canvas.width, 1080 / canvas.height);
  const dw = canvas.width * scale;
  const dh = canvas.height * scale;
  const ox = (1080 - dw) / 2;
  const oy = (1080 - dh) / 2;
  ctx.drawImage(canvas, ox, oy, dw, dh);

  const a = document.createElement("a");
  a.href = out.toDataURL("image/png");
  a.download = "itsmyparty-invite.png";
  a.click();
}
