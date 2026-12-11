import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

// Vite can rewrite new URL(..., import.meta.url) into a browser asset URL in jsdom.
// Read the actual checked-in loader independently of that transform.
const candidates = [resolve(process.cwd(), "client/public/terminal-loader.js"), resolve(process.cwd(), "public/terminal-loader.js")];
const loaderPath = candidates.find(existsSync);
if (!loaderPath) throw new Error("Missing terminal-loader.js fixture");
const source = readFileSync(loaderPath, "utf8");

function install() {
  const script = document.createElement("script");
  script.src = "https://example.test/aprende-brasil/terminal-loader.js";
  const spy = vi.spyOn(document, "currentScript", "get").mockReturnValue(script);
  window.eval(source);
  spy.mockRestore();
  return document.querySelector<HTMLButtonElement>("#terminal-loader")!;
}

afterEach(() => {
  document.querySelector("#terminal-loader")?.remove();
  document.querySelectorAll('script[src$="/belentani-edu-terminal.js"]').forEach(node => node.remove());
  vi.restoreAllMocks();
});

describe("terminal opcional", () => {
  it("não carrega o bundle até o estudante pedir e abre o terminal quando pronto", () => {
    const button = install();
    expect(button).toBeTruthy();
    expect(document.querySelector('script[src$="/belentani-edu-terminal.js"]')).toBeNull();
    button.click();
    const script = document.querySelector<HTMLScriptElement>('script[src$="/belentani-edu-terminal.js"]')!;
    expect(script.src).toBe("https://example.test/aprende-brasil/belentani-edu-terminal.js");
    expect(button.disabled).toBe(true);
    const host = document.createElement("belentani-edu-terminal");
    const launcher = document.createElement("button");
    launcher.id = "launcher";
    const open = vi.fn();
    launcher.addEventListener("click", open);
    host.attachShadow({ mode: "open" }).appendChild(launcher);
    document.body.appendChild(host);
    script.dispatchEvent(new Event("load"));
    expect(open).toHaveBeenCalledOnce();
    expect(document.querySelector("#terminal-loader")).toBeNull();
    host.remove();
  });
});
