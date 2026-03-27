"use client";

/** Pause + mute embedded YouTube so capture doesn’t unpause audio. */
export const IMP_BEFORE_CAPTURE = "imp-party-before-capture";

/** Restore volume after PNG save attempt (success or failure). */
export const IMP_AFTER_CAPTURE = "imp-party-after-capture";

const FILENAME = "itsmyparty-invite.png";

function isIOSLike(): boolean {
  if (typeof navigator === "undefined") return false;
  if (/iPad|iPhone|iPod/i.test(navigator.userAgent)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

/** iOS Safari often blocks programmatic downloads — open the PNG so the user can long-press → Save. */
function openImageTabForSave(dataUrl: string): void {
  const src = dataUrl.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head><body style="margin:0;background:#1a1025;color:#f4f0ff;font-family:system-ui,sans-serif;text-align:center;padding:max(16px,env(safe-area-inset-top)) 16px 24px"><p style="font-size:15px;line-height:1.4;margin:0 0 12px">Long-press the invite → <strong>Add to Photos</strong> or Save Image.</p><img src="${src}" style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.4)" alt="Party invite"/></body></html>`;
  const w = window.open("", "_blank");
  if (!w) {
    window.alert("Pop-up blocked. Allow pop-ups for this site, or take a screenshot of the invite.");
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

async function tryHtmlToImageBlob(el: HTMLElement): Promise<Blob | null> {
  const { toBlob } = await import("html-to-image");
  try {
    return await toBlob(el, {
      pixelRatio: 2,
      cacheBust: true,
    });
  } catch (e) {
    console.warn("[download-invite] html-to-image toBlob failed", e);
    return null;
  }
}

async function tryHtmlToImagePng(el: HTMLElement): Promise<string | null> {
  const { toPng } = await import("html-to-image");
  try {
    return await toPng(el, {
      pixelRatio: 2,
      cacheBust: true,
    });
  } catch (e) {
    console.warn("[download-invite] html-to-image toPng failed", e);
    return null;
  }
}

async function tryHtml2CanvasBlob(el: HTMLElement): Promise<Blob | null> {
  const html2canvas = (await import("html2canvas")).default;
  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    logging: false,
    backgroundColor: null,
    foreignObjectRendering: false,
  });
  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b), "image/png", 1);
  });
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("read failed"));
    r.readAsDataURL(blob);
  });
}

function triggerBlobDownload(blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = FILENAME;
  a.rel = "noopener";
  a.style.display = "none";
  document.body.appendChild(a);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 250);
    });
  });
}

/** Invite card root — themes must set this on the captured div. */
export function getInviteCardElement(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-invite-card]");
}

/** Used by the Share bar on /invite (finds the card automatically). */
export async function downloadInviteScreenshot(): Promise<void> {
  const el = getInviteCardElement();
  if (!el) {
    window.alert("Invite card not found. Wait for the page to finish loading.");
    return;
  }
  await downloadInviteCardAsPng(el);
}

/**
 * Capture invite card: html-to-image first (better with gradients / modern CSS),
 * then html2canvas. iOS opens a new tab with the PNG for long-press save.
 */
export async function downloadInviteCardAsPng(cardEl: HTMLElement) {
  const afterCapture = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(IMP_AFTER_CAPTURE, { bubbles: false }));
    }
  };

  try {
    if (typeof window !== "undefined") {
      (document.activeElement as HTMLElement | null)?.blur?.();
      window.dispatchEvent(new CustomEvent(IMP_BEFORE_CAPTURE, { bubbles: false }));
      await new Promise((r) => setTimeout(r, 500));
    }

    if (isIOSLike()) {
      let dataUrl = await tryHtmlToImagePng(cardEl);
      if (!dataUrl) {
        const b = await tryHtml2CanvasBlob(cardEl);
        if (b) dataUrl = await blobToDataUrl(b);
      }
      if (!dataUrl) throw new Error("Could not capture invite");
      openImageTabForSave(dataUrl);
      return;
    }

    let blob = await tryHtmlToImageBlob(cardEl);
    if (!blob) {
      blob = await tryHtml2CanvasBlob(cardEl);
    }
    if (!blob) throw new Error("Could not create PNG");

    triggerBlobDownload(blob);
  } catch (e) {
    console.error("[download-invite]", e);
    try {
      const dataUrl = await tryHtmlToImagePng(cardEl);
      if (dataUrl) {
        openImageTabForSave(dataUrl);
        return;
      }
    } catch {
      /* ignore */
    }
    window.alert("Couldn’t save the image. A new tab may open with the picture — or take a screenshot of the invite.");
  } finally {
    afterCapture();
  }
}
