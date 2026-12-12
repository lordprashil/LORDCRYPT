import { generatePin, generateKeyFile } from "./lckey.js";

const btn = document.getElementById("generate");
const out = document.getElementById("output");
const pinEl = document.getElementById("pin");
const dl = document.getElementById("download");
const clearBtn = document.getElementById("clear");
const copyBtn = document.getElementById("copy-pin");
const errEl = document.getElementById("error");

let current = null; // { fileText, pin, fileName } kept in memory only

btn.addEventListener("click", async () => {
  errEl.textContent = "";
  try {
    const fileText = await generateKeyFile();
    const pin = generatePin();
    const keyId = JSON.parse(fileText).key_id.slice(0, 8);
    current = { fileText, pin, fileName: `lord-axel-${keyId}.lckey` };
    pinEl.textContent = pin;
    out.hidden = false;
    btn.disabled = true;
  } catch (e) {
    errEl.textContent = e.message || "Could not generate credentials.";
  }
});

dl.addEventListener("click", () => {
  if (!current) return;
  const blob = new Blob([current.fileText], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = current.fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
});

copyBtn.addEventListener("click", async () => {
  if (current) await navigator.clipboard.writeText(current.pin);
});

clearBtn.addEventListener("click", () => {
  current = null;
  pinEl.textContent = "";
  out.hidden = true;
  btn.disabled = false;
});
