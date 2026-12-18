// The dot on Plugins in the sidebar shows available plugin updates.

const navBtn = () => mode === "window" && document.querySelector('#nav button[data-view="plugins"]');

// the updates waiting, read again on focus, every 15 minutes and when
// plugins.js has changed what is installed
window.renderPluginDot = async () => {
  if (!navBtn()) return;
  const u = await api("plugins/updates").catch(() => null);
  const n = u?.waiting?.length || 0;
  if (pluginUpdates !== n) {
    pluginUpdates = n;
    navSubs();
  }
  const title = n ? t(n === 1 ? "An update for {name} is out" : "Updates for {n} plugins are out", { n, name: u.waiting[0].package }) : "";
  const b = navBtn();
  b.classList.toggle("has-dot", !!title);
  if (title) b.title = title;
  else b.removeAttribute("title");
};

renderPluginDot();
window.addEventListener("focus", () => renderPluginDot());
setInterval(() => renderPluginDot(), 15 * 60 * 1000);
