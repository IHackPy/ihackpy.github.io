# ihackpy.github.io

Personal security engineering portfolio for **Himanshu Awasthi** — live at [https://ihackpy.github.io/](https://ihackpy.github.io/).

## Featured Projects
- **[CyberFeed](https://ihackpy.github.io/CyberFeed/)** — Daily Cybersecurity & Threat Intelligence Brain Map (30-day rolling archive mapping CVEs, CISA KEV advisories, AI/Agentic threats, Cloud & SaaS, GRC controls, and MITRE ATT&CK TTPs).
- **[ScopeGuard](https://ihackpy.github.io/ScopeGuard/)** ([GitHub](https://github.com/IHackPy/ScopeGuard)) — 100% client-side Zero-Trust AI Agent & MCP (`mcp.json`) permission auditor mapped to OWASP Agentic Top 10 (2026), OWASP LLM (2026), and MCP security standards.

## Repository Structure
- `index.html` — Portfolio page with interactive hero terminal, redacted current-role Easter egg, and print-friendly CV layout.
- `404.html` — Terminal-themed GitHub Pages fallback route.
- `assets/css/styles.css` & `assets/css/404.css` — Externalized stylesheets (including `@media print` redacted CV styling).
- `assets/js/main.js` — Matrix rain, scroll-spy, jump-scroll reveal, interactive terminal commands, and localized card detonation FX.
- `.well-known/security.txt` — RFC 9116 security contact policy.
- `.nojekyll` — Ensures GitHub Pages serves static assets and `.well-known/` dotfiles directly.

## Security Posture
- **Strict Content Security Policy (CSP):** Zero inline `<script>`, `<style>`, or `style="..."` attributes (`script-src 'self'` on `index.html`, `script-src 'none'` on `404.html`).
- **Subresource Integrity (SRI):** SHA-512 `integrity` + `crossorigin="anonymous"` on external Font Awesome CSS.
- **Link & Referrer Hardening:** `rel="noopener noreferrer"` on external `target="_blank"` links and `strict-origin-when-cross-origin` referrer policy.
- **OpSec Redaction:** No public phone number or home address; current role details are redacted at the HTML source level.
