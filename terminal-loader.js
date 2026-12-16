/* Load the optional educational terminal only on explicit request. */
(function () {
  "use strict";
  const source = document.currentScript?.src;
  if (!source) return;
  const url = new URL("belentani-edu-terminal.js", source);
  const button = document.createElement("button");
  button.type = "button";
  button.id = "terminal-loader";
  button.className = "secondary-button";
  button.textContent = "Terminal e ferramentas (Alt+T)";
  button.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:1000;max-width:calc(100vw - 32px);background:#fff;color:#20231f";
  document.body.appendChild(button);
  let loading = false;
  function shortcut(event) {
    if ((event.altKey && event.key.toLowerCase() === "t") || (event.ctrlKey && event.key === "`")) {
      event.preventDefault();
      load();
    }
  }
  function load() {
    if (loading) return;
    loading = true;
    button.disabled = true;
    button.textContent = "Carregando ferramentas…";
    const script = document.createElement("script");
    script.src = url.href;
    function failed() {
      script.remove();
      loading = false;
      button.disabled = false;
      button.textContent = "Tentar abrir terminal novamente";
    }
    script.onerror = failed;
    script.onload = () => {
      const launcher = document.querySelector("belentani-edu-terminal")?.shadowRoot?.getElementById("launcher");
      if (!launcher) { failed(); return; }
      window.removeEventListener("keydown", shortcut);
      button.remove();
      launcher.click();
    };
    document.head.appendChild(script);
  }
  button.addEventListener("click", load);
  window.addEventListener("keydown", shortcut);
})();
