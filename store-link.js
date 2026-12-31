/* THE ONE SWITCH FOR THIS WEBSITE
   While this is empty, every page says "Coming to Microsoft Store".
   When the app is live, paste its Microsoft Store link between the quotes, save and push.
   Example: "https://apps.microsoft.com/detail/XXXXXXXXXXXX"
   To go back to "Coming", empty the quotes again. */
var STORE_LINK = "";

/* Nothing below needs changing. */
(function () {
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
    swap(a, [["Coming to Microsoft Store", "Download now"]]);
  });
  swap(document.body, words.concat([["Coming to Microsoft Store", "Available in Microsoft Store"]]));
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) { swap(s, words); });
  function swap(root, list) {
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) {
      if (n.parentNode.tagName === "SCRIPT" && root.tagName !== "SCRIPT") continue;
      list.forEach(function (w) { if (n.data.indexOf(w[0]) >= 0) n.data = n.data.split(w[0]).join(w[1]); });
    }
  }
})();
