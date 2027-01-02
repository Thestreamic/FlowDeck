/* THE ONE SWITCH FOR THIS WEBSITE
   While this is empty, every page says "Coming to Microsoft Store".
   When the app is live, paste its Microsoft Store link between the quotes, save and push.
   Example: "https://apps.microsoft.com/detail/XXXXXXXXXXXX"
   To go back to "Coming", empty the quotes again. */
var STORE_LINK = "";

/* Nothing below needs changing. */
(function () {
  var WHERE = "Available only for users in India and Singapore.", ZONES = { IN: ["Asia/Kolkata", "Asia/Calcutta"], SG: ["Asia/Singapore"] };
  document.querySelectorAll("a").forEach(function (a) {
    if (a.textContent.indexOf("Coming to Microsoft Store") < 0 || a.closest("nav,footer") || a.getBoundingClientRect().top + scrollY < 90) return;
    var box = a.parentNode; if (box.querySelector("[data-where]")) return;
    var p = document.createElement("p"); p.setAttribute("data-where", ""); p.textContent = WHERE;
    p.style.cssText = "flex-basis:100%;width:100%;margin:10px 0 0;font-size:14px;font-weight:600"; box.appendChild(p);
  });
  var link = STORE_LINK.trim();
  if (!/^https:\/\/(apps|www)\.microsoft\.com\/\S+$/.test(link)) return;
  var words = [
    ["PC Care is on its way to the Microsoft Store. The price will be shown there.", "PC Care is available in the Microsoft Store. The price is shown there."],
    ["PC Care is coming to the Microsoft Store", "PC Care is available in the Microsoft Store"],
    ["It will be a one-time purchase", "It is a one-time purchase"],
    ["coming to the Microsoft Store", "available in the Microsoft Store"]
  ];
  document.querySelectorAll("a").forEach(function (a) {
    if (a.textContent.indexOf("Coming to Microsoft Store") < 0) return;
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", ask);
    swap(a, [["Coming to Microsoft Store", "Download now"]]);
  });
  swap(document.body, words.concat([["Coming to Microsoft Store", "Available in Microsoft Store"]]));
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) { swap(s, words); });
  /* Before the Store opens: the licence with own risk, and the known limits, each with its own box. */
  function ask(e) {
    if (!window.HTMLDialogElement) return;
    e.preventDefault();
    var d = document.createElement("dialog");
    d.setAttribute("aria-labelledby", "pc-risk");
    d.style.cssText = "max-width:600px;width:calc(100% - 32px);max-height:88vh;overflow:auto;padding:26px;border:1px solid #c9d3e4;border-radius:18px;background:#fff;color:#111827;font:15px/1.55 Inter,system-ui,sans-serif;text-align:left";
    d.innerHTML = '<h2 id="pc-risk" style="margin:0 0 8px;font-size:22px;color:#111827">You use PC Care at your own risk and responsibility</h2>' +
      '<p style="margin:0 0 12px;color:#374151">You decide what it does. As far as the law where you live allows, the developer and creator, The Streamic and its team are not responsible for damage, loss or misuse. Your statutory rights as a consumer are not affected.</p>' +
      '<b>Known limits</b><ul style="margin:4px 0 14px;padding-left:20px;color:#374151"><li>It cannot find every threat, hidden recording, tracker, fault or outdated app, and it can be wrong.</li><li>It watches only at intervals and while it is running. Alerts can be late or not arrive.</li><li>It is not antivirus and not a backup tool, and does not promise a faster PC.</li><li>App updates, and some other changes, cannot be undone from PC Care.</li><li>Stopping a tracker or browser link can stop part of an app or website from working.</li><li>Its results depend on Windows, your hardware and public lists made by others, which can be wrong or stop.</li></ul>' +
      '<label style="display:block;margin:0 0 14px"><b>Where do you live?</b><select data-land style="display:block;width:100%;margin-top:6px;padding:10px;font:inherit;border:1px solid #c9d3e4;border-radius:10px"><option value="">Choose a country</option><option value="IN">India</option><option value="SG">Singapore</option><option value="O">Another country</option></select></label><p data-msg role="status" style="margin:0 0 12px;color:#b42318;font-weight:600"></p>' +
      '<label style="display:flex;gap:10px;margin:0 0 10px;cursor:pointer"><input type="checkbox" style="width:20px;height:20px;flex:none;margin-top:1px"><span>I accept the <a href="pccare-eula.html" target="_blank" style="color:#1d4ed8;text-decoration:underline">Licence Agreement</a>, and that I use PC Care at my own risk and responsibility.</span></label>' +
      '<label style="display:flex;gap:10px;margin:0 0 18px;cursor:pointer"><input type="checkbox" style="width:20px;height:20px;flex:none;margin-top:1px"><span>I separately accept the known limits listed above, and I will keep my own backups.</span></label>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" data-go disabled style="font:600 15px Inter,system-ui,sans-serif;padding:12px 18px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;cursor:pointer;opacity:.45">Accept and open Microsoft Store</button><button type="button" data-no style="font:600 15px Inter,system-ui,sans-serif;padding:12px 18px;border:1px solid #c9d3e4;border-radius:10px;background:#fff;color:#111827;cursor:pointer">Cancel</button></div>';
    var boxes = d.querySelectorAll("input"), go = d.querySelector("[data-go]"), land = d.querySelector("[data-land]"), msg = d.querySelector("[data-msg]");
    d.addEventListener("change", function () {
      /* The country the person chooses must match the PC's time zone. Nothing is sent or kept. */
      var ok = ZONES[land.value] && ZONES[land.value].indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone) >= 0;
      msg.textContent = !land.value || ok ? "" : "Sorry, PC Care is available only for users in India and Singapore." + (ZONES[land.value] ? " Your PC shows another region." : "");
      go.disabled = !(ok && boxes[0].checked && boxes[1].checked);
      go.style.opacity = go.disabled ? ".45" : "1";
    });
    go.addEventListener("click", function () { window.open(link, "_blank", "noopener"); d.close(); });
    d.querySelector("[data-no]").addEventListener("click", function () { d.close(); });
    d.addEventListener("close", function () { d.remove(); });
    document.body.appendChild(d);
    d.showModal();
  }
  function swap(root, list) {
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) {
      if (n.parentNode.tagName === "SCRIPT" && root.tagName !== "SCRIPT") continue;
      list.forEach(function (w) { if (n.data.indexOf(w[0]) >= 0) n.data = n.data.split(w[0]).join(w[1]); });
    }
  }
})();
