// path: huptcha/src/main.ts
type HuptchaVersion = "v1" | "v2";

const API_BASE = "https://huptcha-api.workers.dev";

function buildEmbedSnippet(version: HuptchaVersion, siteKey: string): string {
  const safeKey = siteKey.trim() || "pub_xxx";
  return [
    `<link rel="stylesheet" href="${API_BASE}/api/style.css">`,
    `<div class="huptcha" data-version="${version}" data-sitekey="${safeKey}"></div>`,
    `<script src="${API_BASE}/api/${version}.js" async defer></script>`,
  ].join("\n");
}

function initDocsPreview(): void {
  const preview = document.querySelector<HTMLElement>("[data-embed-preview]");
  const versionSelect = document.querySelector<HTMLSelectElement>("[data-embed-version]");
  const keyInput = document.querySelector<HTMLInputElement>("[data-embed-sitekey]");
  const copyButton = document.querySelector<HTMLButtonElement>("[data-embed-copy]");

  if (!preview || !versionSelect) return;

  const render = () => {
    const version = (versionSelect.value === "v1" ? "v1" : "v2") as HuptchaVersion;
    preview.textContent = buildEmbedSnippet(version, keyInput?.value ?? "pub_xxx");
  };

  versionSelect.addEventListener("change", render);
  keyInput?.addEventListener("input", render);
  render();

  copyButton?.addEventListener("click", async () => {
    if (!preview.textContent || !navigator.clipboard) return;
    await navigator.clipboard.writeText(preview.textContent);
    const original = copyButton.textContent;
    copyButton.textContent = "コピーしました";
    window.setTimeout(() => {
      copyButton.textContent = original;
    }, 1500);
  });
}

document.addEventListener("DOMContentLoaded", initDocsPreview);
