(function (s, e, n, d, er) {
  s.Sender = er;
  s[er] = s[er] || function () {
    (s[er].q = s[er].q || []).push(arguments);
  };
  s[er].l = Date.now();
  s[er].on = function (event, callback) {
    s[er].listeners = s[er].listeners || {};
    (s[er].listeners[event] = s[er].listeners[event] || []).push(callback);
  };
  const script = e.createElement(n);
  script.async = true;
  script.src = d;
  e.head.appendChild(script);
})(window, document, "script", "https://cdn.sender.net/accounts_resources/universal.js", "sender");
sender("1dee1c85fc7124");

// Sender mounts the scroll popup directly under body, outside the footer.
function styleScrollPopup() {
  const root = document.querySelector('body > [data-sender-form="dLg8KD"]')?.shadowRoot;
  if (!root || root.querySelector("style[data-novus-popup]")) return;
  const style = document.createElement("style");
  style.dataset.novusPopup = "";
  style.textContent = ".fbr-branding { display: none !important; }";
  root.appendChild(style);
}
new MutationObserver(styleScrollPopup).observe(document.body, { childList: true });
styleScrollPopup();

// Sender renders the inline form asynchronously in its own shadow root.
// Keep these spacing overrides scoped to this form, never the scroll popup.
const field = document.querySelector("#newsletter .sender-form-field");
if (field) {
  const observer = new MutationObserver(() => {
    const root = field.querySelector(".sender-form-v2")?.shadowRoot;
    if (!root) return;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
      .sender-main { background: transparent !important; }
      .sender-main > .sender-block-container { padding-block: 0 !important; }
      .sender-main .sender-block-button { min-height: 44px !important; padding-block: 10px !important; }
      .sender-main :is(h1, h2, h3, label, label *, p, p *, .fb-field--checkbox, .fb-field--checkbox *) { color: var(--muted-foreground, #526071) !important; }
      .sender-main .sender-block-button, .sender-main .sender-block-button * { color: white !important; }
      .sender-main a:not(.sender-block-button) { color: var(--primary, #0072ce) !important; text-decoration: underline !important; }
      .sender-main [role="alert"] { color: #b42318 !important; }
      @media (min-width: 640px) {
        .sender-main .is-direction-row:has(> .fb-field--email) {
          display: grid !important;
          grid-template-columns: var(--signup-columns) !important;
          gap: 12px !important;
        }
        .sender-main .is-direction-row:has(> .fb-field--email) > * { width: 100% !important; }
      }
      /* Temporary while the paid account settings propagate. */
      .fbr-box .fbr-branding { display: none !important; }
    `);
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    // Align only the email row to the full copy block, even when the copy wraps.
    const copy = document.getElementById("newsletter-title").parentElement;
    const alignRow = new ResizeObserver(() => {
      const email = root.querySelector('input[type="email"]');
      if (!email) return;
      const box = email.getBoundingClientRect();
      const offset = (copy.getBoundingClientRect().height - box.height) / 2
        - (box.top - field.getBoundingClientRect().top);
      field.parentElement.style.setProperty("--signup-offset", Math.max(0, offset) + "px");
    });
    alignRow.observe(copy);
    alignRow.observe(field);
    observer.disconnect();
  });
  observer.observe(field, { childList: true, subtree: true });
}

