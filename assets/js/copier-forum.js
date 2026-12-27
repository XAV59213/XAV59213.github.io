/* Bouton « Copier pour Forum Domotique » sur les pages article.
   Copie le contenu de l’article dans le presse-papiers en HTML riche (text/html)
   avec un repli en texte brut (text/plain), pour le coller dans l’éditeur visuel
   de forumdomotique.com (Invision Community 5, éditeur ipsEditorv5). */
(function () {
  "use strict";

  var SITE = "https://xav59213.github.io";
  var box = document.querySelector("[data-copier-forum]");
  if (!box) return;
  var btn = box.querySelector(".copier-forum-btn");
  var status = box.querySelector(".copier-forum-status");
  if (!btn) return;
  box.hidden = false;

  /* Éléments propres à la vitrine, sans intérêt dans un message du forum. */
  var REMOVE = [
    "script", "style", "noscript", "template", "svg", "button", "input", "select", "textarea",
    "form", "iframe.giscus-frame", "nav",
    ".fil-ariane", ".ha-breadcrumb", ".ha-prevnext", ".auteur-byline", ".audience-article",
    ".page-views", ".pdf-download", ".forum-ha-lien", ".downloads-count",
    ".don-block", ".a-lire-aussi", ".giscus-comments", ".article-comments", ".comments",
    ".github-star-block", ".github-star-cta", ".github-activity-block",
    ".carousel-nav", ".carousel-dots", ".carousel-live", ".carousel-hint",
    ".code-copy-btn", ".copier-forum", ".skip-link", ".visually-hidden", ".sr-only",
    ".lexique-toc", ".lexique-alpha", "[hidden]", "[aria-hidden='true']"
  ].join(",");

  var KEEP_ATTRS = {
    A: ["href"],
    IMG: ["src", "alt"],
    TD: ["colspan", "rowspan"],
    TH: ["colspan", "rowspan"],
    OL: ["start"]
  };

  var BLOCKS = ["P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE", "PRE",
    "TABLE", "THEAD", "TBODY", "TFOOT", "TR", "HR", "DIV", "SECTION", "ASIDE", "ARTICLE",
    "FIGURE", "FIGCAPTION", "HEADER", "FOOTER", "MAIN", "DL", "DT", "DD", "DETAILS"];

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  function absolute(url) {
    if (!url) return url;
    url = url.trim();
    if (/^(mailto:|tel:|javascript:)/i.test(url)) return url;
    try {
      var u = new URL(url, document.baseURI);
      if (u.protocol !== "http:" && u.protocol !== "https:") return url;
      if (u.origin === location.origin || /(^|\.)github\.io$/.test(u.hostname) && u.hostname === "xav59213.github.io") {
        return SITE + u.pathname + u.search + u.hash;
      }
      return u.href;
    } catch (e) {
      return url;
    }
  }

  function canonicalUrl() {
    var link = document.querySelector("link[rel='canonical']");
    var href = link && link.getAttribute("href");
    if (href) return absolute(href);
    return SITE + location.pathname;
  }

  function make(tag, text) {
    var el = document.createElement(tag);
    if (text != null) el.textContent = text;
    return el;
  }

  function replaceWithChildren(el) {
    var parent = el.parentNode;
    if (!parent) return;
    while (el.firstChild) parent.insertBefore(el.firstChild, el);
    parent.removeChild(el);
  }

  function captionParagraph(figcaption) {
    var p = make("p");
    var em = make("em");
    while (figcaption.firstChild) em.appendChild(figcaption.firstChild);
    p.appendChild(em);
    return p;
  }

  function videoLink(url, label) {
    var p = make("p");
    var a = make("a", label || "Voir la vidéo");
    a.setAttribute("href", absolute(url));
    p.appendChild(a);
    return p;
  }

  function youtubeWatch(src) {
    var m = /(?:youtube(?:-nocookie)?\.com\/embed\/|youtu\.be\/)([\w-]{6,})/.exec(src || "");
    return m ? "https://www.youtube.com/watch?v=" + m[1] : src;
  }

  function buildFragment() {
    var main = document.getElementById("content") || document.querySelector("main") || document.body;
    var root = make("div");
    var body = main.querySelector(".article-body");
    root.appendChild((body || main).cloneNode(true));
    /* Cas d’usage et questions fréquentes rendus après le corps de l’article. */
    if (body) {
      each(main.querySelectorAll(".page-cas-usage, .page-faq"), function (sec) {
        if (!body.contains(sec)) root.appendChild(sec.cloneNode(true));
      });
    }

    /* Sommaires du lexique : gardés comme listes simples, sans liens internes (les ancres n’existent pas sur le forum). */
    each(root.querySelectorAll("nav.lexique-toc, nav.lexique-alpha"), function (nav) {
      each(nav.querySelectorAll("a"), function (a) { replaceWithChildren(a); });
      var div = make("div");
      while (nav.firstChild) div.appendChild(nav.firstChild);
      nav.parentNode.replaceChild(div, nav);
    });
    each(root.querySelectorAll("a[href^='#']"), function (a) { replaceWithChildren(a); });

    each(root.querySelectorAll(REMOVE), function (el) { if (el.parentNode) el.parentNode.removeChild(el); });

    /* Galeries : les images sont reprises l’une après l’autre, sans les commandes du carrousel. */
    each(root.querySelectorAll(".carousel"), function (car) {
      var slides = car.querySelectorAll("figure, .photo-slide");
      if (!slides.length) { car.parentNode.removeChild(car); return; }
      each(slides, function (s) { car.parentNode.insertBefore(s, car); });
      car.parentNode.removeChild(car);
    });

    /* Images : <picture> devient <img>, le lien d’agrandissement est retiré. */
    each(root.querySelectorAll("picture"), function (pic) {
      var img = pic.querySelector("img");
      if (img) pic.parentNode.replaceChild(img, pic); else pic.parentNode.removeChild(pic);
    });
    each(root.querySelectorAll("a"), function (a) {
      var kids = Array.prototype.filter.call(a.childNodes, function (n) {
        return !(n.nodeType === 3 && !n.textContent.trim());
      });
      if (kids.length === 1 && kids[0].nodeType === 1 && kids[0].tagName === "IMG") {
        a.parentNode.replaceChild(kids[0], a);
      }
    });

    /* Vidéos et lecteurs intégrés : remplacés par un lien. */
    each(root.querySelectorAll("video"), function (v) {
      var src = v.getAttribute("src");
      if (!src) { var s = v.querySelector("source[src]"); src = s && s.getAttribute("src"); }
      if (src) v.parentNode.replaceChild(videoLink(src, "Voir la vidéo"), v);
      else v.parentNode.removeChild(v);
    });
    each(root.querySelectorAll("iframe"), function (f) {
      var src = f.getAttribute("src") || "";
      if (!src) { f.parentNode.removeChild(f); return; }
      var yt = youtubeWatch(src);
      f.parentNode.replaceChild(videoLink(yt, yt !== src ? "Voir la vidéo sur YouTube" : (f.getAttribute("title") || "Voir le contenu intégré")), f);
    });

    /* Légendes : un paragraphe en italique sous l’image, que le forum conserve. */
    each(root.querySelectorAll("figure"), function (fig) {
      var cap = fig.querySelector(":scope > figcaption");
      var parent = fig.parentNode;
      var children = Array.prototype.slice.call(fig.childNodes);
      children.forEach(function (n) { if (n !== cap) parent.insertBefore(n, fig); });
      if (cap) parent.insertBefore(captionParagraph(cap), fig);
      parent.removeChild(fig);
    });
    each(root.querySelectorAll("figcaption"), function (cap) {
      cap.parentNode.replaceChild(captionParagraph(cap), cap);
    });

    /* Blocs repliables (correctifs) : titre en gras puis contenu. */
    each(root.querySelectorAll("details"), function (d) {
      var sum = d.querySelector(":scope > summary");
      if (sum) {
        var p = make("p");
        var strong = make("strong");
        var parts = Array.prototype.map.call(sum.children, function (c) { return c.textContent.trim(); }).filter(Boolean);
        strong.textContent = parts.length ? parts.join(" · ") : sum.textContent.replace(/\s+/g, " ").trim();
        p.appendChild(strong);
        d.parentNode.insertBefore(p, d);
      }
      replaceWithChildren(d);
      if (sum && sum.parentNode) sum.parentNode.removeChild(sum);
    });
    each(root.querySelectorAll("summary"), function (s) { s.parentNode.removeChild(s); });

    /* Titres : le forum utilise h2 et h3. */
    each(root.querySelectorAll("h1"), function (h) {
      var h2 = make("h2");
      while (h.firstChild) h2.appendChild(h.firstChild);
      h.parentNode.replaceChild(h2, h);
    });
    each(root.querySelectorAll("h4, h5, h6"), function (h) {
      var h3 = make("h3");
      while (h.firstChild) h3.appendChild(h.firstChild);
      h.parentNode.replaceChild(h3, h);
    });

    /* Libellés de la fiche produit affichés en bloc : ajouter « : ». */
    each(root.querySelectorAll(".product-meta p > span"), function (s) {
      s.parentNode.insertBefore(document.createTextNode(" : "), s.nextSibling);
    });

    /* Adresses absolues. */
    each(root.querySelectorAll("a[href]"), function (a) { a.setAttribute("href", absolute(a.getAttribute("href"))); });
    each(root.querySelectorAll("img"), function (img) {
      var src = img.getAttribute("src") || img.getAttribute("data-src");
      if (!src) { img.parentNode.removeChild(img); return; }
      img.setAttribute("src", absolute(src));
    });

    /* Conteneurs neutres déballés ; un div de texte seul devient un paragraphe. */
    var changed = true;
    while (changed) {
      changed = false;
      each(root.querySelectorAll("div, section, aside, article, header, footer, main, span:empty"), function (el) {
        if (!el.parentNode) return;
        var hasBlock = Array.prototype.some.call(el.children, function (c) { return BLOCKS.indexOf(c.tagName) !== -1; });
        if (hasBlock || !el.textContent.trim() && !el.querySelector("img")) {
          replaceWithChildren(el);
        } else {
          var p = make("p");
          while (el.firstChild) p.appendChild(el.firstChild);
          el.parentNode.replaceChild(p, el);
        }
        changed = true;
      });
    }
    each(root.querySelectorAll("span"), function (s) { replaceWithChildren(s); });

    /* Attributs inutiles retirés. */
    each(root.querySelectorAll("*"), function (el) {
      var keep = KEEP_ATTRS[el.tagName] || [];
      Array.prototype.slice.call(el.attributes).forEach(function (at) {
        if (keep.indexOf(at.name) === -1) el.removeAttribute(at.name);
      });
    });

    /* Paragraphes vides retirés ; images seules placées dans un paragraphe. */
    each(root.querySelectorAll("p"), function (p) {
      if (!p.textContent.trim() && !p.querySelector("img")) p.parentNode.removeChild(p);
    });
    each(root.querySelectorAll("img"), function (img) {
      if (img.parentNode && img.parentNode.tagName !== "P" && img.parentNode.tagName !== "A") {
        var p = make("p");
        img.parentNode.insertBefore(p, img);
        p.appendChild(img);
      }
    });

    var canon = canonicalUrl();
    var end = make("p");
    var a = make("a", canon);
    a.setAttribute("href", canon);
    end.appendChild(document.createTextNode("Article original : "));
    end.appendChild(a);
    root.appendChild(end);
    return root;
  }

  function toPlainText(root) {
    var out = [];
    function walk(node, ctx) {
      if (node.nodeType === 3) {
        out.push(node.textContent.replace(/\s+/g, " "));
        return;
      }
      if (node.nodeType !== 1) return;
      var tag = node.tagName;
      if (tag === "BR") { out.push("\n"); return; }
      if (tag === "PRE") { out.push("\n" + node.textContent.replace(/\n$/, "") + "\n\n"); return; }
      if (tag === "LI") {
        var prefix = ctx.ordered ? (ctx.index++) + ". " : "- ";
        out.push("\n" + ctx.indent + prefix);
        var inner = { indent: ctx.indent + "  ", ordered: false, index: 1 };
        each(node.childNodes, function (c) { walk(c, inner); });
        return;
      }
      if (tag === "UL" || tag === "OL") {
        var sub = { indent: ctx.indent, ordered: tag === "OL", index: parseInt(node.getAttribute("start") || "1", 10) };
        each(node.childNodes, function (c) { walk(c, sub); });
        out.push("\n");
        return;
      }
      if (tag === "TR") {
        var cells = [];
        each(node.children, function (c) { cells.push(c.textContent.replace(/\s+/g, " ").trim()); });
        out.push("\n" + cells.join(" | "));
        return;
      }
      var isBlock = BLOCKS.indexOf(tag) !== -1;
      if (isBlock) out.push("\n");
      each(node.childNodes, function (c) { walk(c, ctx); });
      if (tag === "A") {
        var href = node.getAttribute("href") || "";
        var label = node.textContent.trim();
        if (href && label && href !== label && !/^mailto:/i.test(href)) out.push(" (" + href + ")");
      }
      if (tag === "IMG") {
        var alt = node.getAttribute("alt");
        if (alt) out.push("[" + alt + "] ");
      }
      if (isBlock) out.push("\n");
    }
    walk(root, { indent: "", ordered: false, index: 1 });
    return out.join("")
      .split("\n").map(function (l) { return l.replace(/[ \t]+$/g, "").replace(/^[ \t]+(?=\S)/, function (m) { return m; }); }).join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n";
  }

  function buildHtml(root) {
    return "<html><head><meta charset=\"utf-8\"></head><body>" + root.innerHTML + "</body></html>";
  }

  function fallbackCopy(root) {
    var holder = make("div");
    holder.setAttribute("contenteditable", "true");
    holder.style.position = "fixed";
    holder.style.left = "-9999px";
    holder.style.top = "0";
    holder.appendChild(root.cloneNode(true));
    document.body.appendChild(holder);
    var sel = window.getSelection();
    var saved = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
    var range = document.createRange();
    range.selectNodeContents(holder);
    sel.removeAllRanges();
    sel.addRange(range);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    sel.removeAllRanges();
    if (saved) sel.addRange(saved);
    document.body.removeChild(holder);
    return ok;
  }

  function showStatus(msg, ok) {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle("is-error", !ok);
    window.clearTimeout(showStatus.t);
    showStatus.t = window.setTimeout(function () { status.textContent = ""; }, 6000);
  }

  btn.addEventListener("click", function () {
    var root;
    try {
      root = buildFragment();
    } catch (e) {
      showStatus("La copie a échoué. Sélectionne le texte de l’article et copie-le.", false);
      return;
    }
    var html = buildHtml(root);
    var text = toPlainText(root);
    var done = function () { showStatus("Copié, colle-le dans ton sujet sur Forum Domotique", true); };
    var fail = function () {
      if (fallbackCopy(root)) done();
      else showStatus("La copie a échoué. Sélectionne le texte de l’article et copie-le.", false);
    };
    if (navigator.clipboard && window.ClipboardItem && navigator.clipboard.write) {
      var item;
      try {
        item = new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" })
        });
      } catch (e) { item = null; }
      if (item) {
        navigator.clipboard.write([item]).then(done, fail);
        return;
      }
    }
    fail();
  });

  /* Utilisé par les tests automatiques uniquement. */
  window.copierForumDomotique = {
    html: function () { return buildFragment().innerHTML; },
    text: function () { return toPlainText(buildFragment()); }
  };
})();
