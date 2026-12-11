import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";

const source = readFileSync(new URL("../../public/terminal-loader.js", import.meta.url), "utf8");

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
