/* Bouton « Copier » sur les blocs de code des articles.
   À ajouter au site public : copier ce fichier dans assets/js/copy-code.js
   et l’inclure (defer) depuis _includes/head-custom.html. */
(function () {
  var root = document.querySelector(".main-content");
  if (!root) return;

  root.querySelectorAll("div.highlighter-rouge").forEach(function (box) {
    if (box.closest(".code-copy-wrap")) return;
    var pre = box.querySelector("pre");
    if (!pre) return;

    var wrap = document.createElement("div");
    wrap.className = "code-copy-wrap";
    box.parentNode.insertBefore(wrap, box);
    wrap.appendChild(box);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.textContent = "Copier";
    btn.setAttribute("aria-label", "Copier le code");

    btn.addEventListener("click", function () {
      var text = (pre.textContent || "").replace(/\n$/, "");
      var done = function () {
        btn.textContent = "Copié";
        btn.classList.add("is-copied");
        window.setTimeout(function () {
          btn.textContent = "Copier";
          btn.classList.remove("is-copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });

    wrap.appendChild(btn);
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
})();
