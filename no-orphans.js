/* Typography rule for the whole portfolio:
   never leave a single letter or a short word (1–3 characters) at the end of a line.
   Joins each short word to the next one with a non-breaking space,
   including text that scripts insert later. */
(function () {
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1, SVG: 1 };
  var RE = /(^|[\s(“"‘—])([A-Za-z0-9&+−]{1,3}(?:['’][a-z]{1,2})?) +(?=\S)/g;
  var NUM = /(^|\s)([−+\-]?\d[\d.,]*[%×]?) +(?=\S)/g;

  function fixText(node) {
    var t = node.nodeValue, prev;
    if (!t || t.indexOf(' ') < 0) return;
    do { prev = t; t = t.replace(RE, '$1$2 ').replace(NUM, '$1$2 '); } while (t !== prev);
    if (t !== node.nodeValue) node.nodeValue = t;
  }

  function walk(root) {
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName.toUpperCase()]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        for (var p = n.parentNode; p && p !== root.parentNode; p = p.parentNode)
          if (p.nodeType === 1 && SKIP[p.nodeName.toUpperCase()]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n; while ((n = w.nextNode())) fixText(n);
  }

  function start() {
    walk(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'characterData') fixText(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
