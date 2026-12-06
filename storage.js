/* storage.js — Cookies + localStorage + session backup
   Saves your data in the browser 3 ways, so nothing is lost:
   1. localStorage (main — full plan, logs, adjustments)
   2. Cookies (small prefs — language, name, current week, 1RM — 365 days)
   3. sessionStorage (backup for this tab)
   No account, no server. Clear cookies = clear the small prefs only.
   Works offline. Include this file BEFORE app.js in index.html.
*/
const CookieStore = {
  set(name, value, days = 365) {
    try {
      const d = new Date(); d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
      document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(typeof value === "string" ? value : JSON.stringify(value))}; expires=${d.toUTCString()}; path=/; SameSite=Lax`;
    } catch (e) {}
  },
  get(name) {
    try {
      const m = document.cookie.match(new RegExp("(?:^|; )" + encodeURIComponent(name) + "=([^;]*)"));
      if (!m) return null;
      const v = decodeURIComponent(m[1]);
      try { return JSON.parse(v); } catch (e) { return v; }
    } catch (e) { return null; }
  },
  remove(name) {
    try { document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`; } catch (e) {}
  },
  // Save the small, important prefs as cookies (max ~4KB per cookie)
  savePrefs(state, lang) {
    this.set("overload-lang", lang || "en");
    this.set("overload-name", state.name || "");
    this.set("overload-week", state.currentWeek || 1);
    this.set("overload-1rm", state.oneRM || {});
    this.set("overload-level", state.level || "intermediate");
  },
  loadPrefs() {
    return {
      lang: this.get("overload-lang"),
      name: this.get("overload-name"),
      currentWeek: this.get("overload-week"),
      oneRM: this.get("overload-1rm"),
      level: this.get("overload-level"),
    };
  },
  clearAll() {
    ["overload-lang","overload-name","overload-week","overload-1rm","overload-level","overload-consent"].forEach(n => this.remove(n));
    try { localStorage.removeItem("overload-plan-v2"); sessionStorage.removeItem("overload-plan-v2"); } catch (e) {}
  }
};

// Cookie consent banner — friendly, one tap, remembers your choice
function showCookieBanner(t) {
  if (CookieStore.get("overload-consent")) return;
  if (document.getElementById("cookieBanner")) return;
  const bar = document.createElement("div");
  bar.id = "cookieBanner";
  bar.setAttribute("role", "dialog");
  bar.innerHTML = `
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
      <span aria-hidden="true" style="display:inline-flex;width:22px;height:22px;color:#a6e63b"><svg viewBox="0 0 24 24" style="width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M20 13a8 8 0 1 1-9-9 4 4 0 0 0 9 9Z"/><path d="M8 12h.01M12 16h.01M15 10h.01"/></svg></span>
      <span style="flex:1;min-width:200px">${t ? t("cookieText") : "We save your plan, language and progress in this browser (cookies + local storage) so you can pick up where you left off. No account, nothing sent to a server."}</span>
      <button id="cookieAccept" style="background:#22c55e;color:#052e16;border:0;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer">${t ? t("cookieAccept") : "Save my progress"}</button>
      <button id="cookieDecline" style="background:transparent;color:#f1f5f9;border:1px solid #475569;border-radius:10px;padding:10px 14px;cursor:pointer">${t ? t("cookieDecline") : "Don't save"}</button>
    </div>`;
  bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:999;background:#1e293b;color:#f1f5f9;border:1px solid #334155;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.45);max-width:980px;margin:0 auto";
  document.body.appendChild(bar);
  document.getElementById("cookieAccept").onclick = () => { CookieStore.set("overload-consent", "accepted"); bar.remove(); };
  document.getElementById("cookieDecline").onclick = () => { CookieStore.set("overload-consent", "declined", 30); CookieStore.clearAll(); bar.remove(); };
}
if (typeof module !== "undefined") module.exports = CookieStore;
