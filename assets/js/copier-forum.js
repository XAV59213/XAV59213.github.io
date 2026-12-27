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
    SPAN: ["data-i-color", "data-ips-font-size"],
    DIV: ["class", "data-i-background-color"],
    DETAILS: ["class", "open", "data-i-background-color"],
    SUMMARY: ["class"],
    P: ["style"],
    PRE: ["class"],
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


  /* Mise en forme reprise par l’éditeur du forum (Invision Community 5) :
     encadrés <div class="ipsRichTextBox">, citations <blockquote>, séparateurs <hr>,
     couleurs de la palette du forum <span data-i-color="…">. Les styles CSS (style="color")
     sont retirés par l’éditeur au collage. */
  function colorSpan(color) {
    var s = make("span");
    s.setAttribute("data-i-color", color);
    return s;
  }

  function forumBox(titleNodes, contentNodes, color, collapsible) {
    var boxEl = make(collapsible ? "details" : "div");
    boxEl.setAttribute("class", "ipsRichTextBox ipsRichTextBox--" + (collapsible ? "collapsible" : "alwaysopen"));
    if (collapsible) boxEl.setAttribute("open", "");
    if (color) boxEl.setAttribute("data-i-background-color", color);
    var title = make(collapsible ? "summary" : "div");
    title.setAttribute("class", "ipsRichTextBox__title");
    var tp = make("p");
    (titleNodes || []).forEach(function (n) { tp.appendChild(n); });
    title.appendChild(tp);
    boxEl.appendChild(title);
    (contentNodes || []).forEach(function (n) { boxEl.appendChild(n); });
    if (!boxEl.childNodes.length || boxEl.children.length < 2) boxEl.appendChild(make("p"));
    return boxEl;
  }

  function isForumBox(el) {
    return el.nodeType === 1 && /(^|\s)ipsRichTextBox(\s|$)/.test(el.getAttribute("class") || "");
  }

  function childNodesOf(el) { return Array.prototype.slice.call(el.childNodes); }

  /* Regroupe le contenu d’un conteneur en blocs (les nœuds en ligne vont dans un paragraphe). */
  function blockify(nodes) {
    var out = [];
    var p = null;
    nodes.forEach(function (n) {
      var isBlock = n.nodeType === 1 && BLOCKS.indexOf(n.tagName) !== -1;
      if (isBlock) { p = null; out.push(n); return; }
      if (n.nodeType === 3 && !n.textContent.trim() && !p) return;
      if (!p) { p = make("p"); out.push(p); }
      p.appendChild(n);
    });
    return out.filter(function (n) {
      return !(n.nodeType === 1 && n.tagName === "P" && !n.textContent.trim() && !n.querySelector("img"));
    });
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
      var label = nav.querySelector(".lexique-toc-label");
      var title = [];
      if (label) {
        title.push(make("strong", label.textContent.trim()));
        label.parentNode.removeChild(label);
      }
      nav.parentNode.replaceChild(forumBox(title, blockify(childNodesOf(nav)), null, false), nav);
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



    /* Libellés de la fiche produit affichés en bloc : ajouter « : » (avant la mise en encadré). */
    each(root.querySelectorAll(".product-meta p > span"), function (s) {
      s.parentNode.insertBefore(document.createTextNode(" : "), s.nextSibling);
    });

    /* Cartes du lexique : un tableau du forum à 2 colonnes par thème, une carte par case. */
    function lexiqueCell(card) {
      var td = make("td");
      if (!card) { td.appendChild(make("p")); return td; }
      var h = card.querySelector("h3");
      var badge = card.querySelector(".lexique-badge");
      var aka = card.querySelector(".lexique-aka");
      var tp = make("p");
      if (h) {
        var st = make("strong");
        var col = colorSpan("green");
        var big = make("span");
        big.setAttribute("data-ips-font-size", "125");
        while (h.firstChild) big.appendChild(h.firstChild);
        col.appendChild(big);
        st.appendChild(col);
        tp.appendChild(st);
        h.parentNode.removeChild(h);
      }
      if (aka) {
        tp.appendChild(document.createTextNode(h ? " (" : "("));
        var em = make("em");
        while (aka.firstChild) em.appendChild(aka.firstChild);
        tp.appendChild(em);
        tp.appendChild(document.createTextNode(")"));
        aka.parentNode.removeChild(aka);
      }
      if (tp.childNodes.length) td.appendChild(tp);
      if (badge) {
        var bp = make("p");
        var bs = colorSpan("orange");
        bs.appendChild(make("strong", badge.textContent.trim()));
        bp.appendChild(bs);
        td.appendChild(bp);
        badge.parentNode.removeChild(badge);
      }
      each(card.querySelectorAll(".lexique-note"), function (n) {
        var bq = make("blockquote");
        blockify(childNodesOf(n)).forEach(function (c) { bq.appendChild(c); });
        n.parentNode.replaceChild(bq, n);
      });
      blockify(childNodesOf(card)).forEach(function (c) { td.appendChild(c); });
      if (td.children.length < 1) td.appendChild(make("p"));
      return td;
    }

    each(root.querySelectorAll(".lexique-grid"), function (grid) {
      var cards = Array.prototype.slice.call(grid.querySelectorAll("article.lexique-card"));
      if (!cards.length) return;
      var table = make("table");
      var tbody = make("tbody");
      table.appendChild(tbody);
      for (var i = 0; i < cards.length; i += 2) {
        var tr = make("tr");
        tr.appendChild(lexiqueCell(cards[i]));
        tr.appendChild(lexiqueCell(cards[i + 1] || null));
        tbody.appendChild(tr);
      }
      grid.parentNode.replaceChild(table, grid);
    });
    /* Cartes isolées, hors grille : un encadré du forum par terme. */
    each(root.querySelectorAll("article.lexique-card"), function (card) {
      var td = lexiqueCell(card);
      var title = [];
      var first = td.firstElementChild;
      if (first && first.tagName === "P") {
        while (first.firstChild) title.push(first.firstChild);
        td.removeChild(first);
      }
      card.parentNode.replaceChild(forumBox(title, childNodesOf(td), null, false), card);
    });

    /* Encadrés de la vitrine : encadrés ou citations du forum. */
    var BOXES = [
      [".ha-callout.info", "blue"], [".ha-callout", "yellow"], [".ha-note", "blue"],
      [".ha-avis", "green"], [".product-meta", null], [".code-promo", "green"], [".nuki-acheter", null],
      [".voeux-promo", "green"], [".debuter-demo", "blue"], [".ha-patch-security", "red"]
    ];
    BOXES.forEach(function (spec) {
      each(root.querySelectorAll(spec[0]), function (el) {
        if (!el.parentNode || el.closest(".ipsRichTextBox")) return;
        var kids = blockify(childNodesOf(el));
        var title = [];
        if (kids.length && kids[0].nodeType === 1 && /^H[1-6]$/.test(kids[0].tagName)) {
          var hh = kids.shift();
          var stb = make("strong");
          while (hh.firstChild) stb.appendChild(hh.firstChild);
          title.push(stb);
        }
        el.parentNode.replaceChild(forumBox(title, kids, spec[1], false), el);
      });
    });

    /* Correctifs des versions : encadrés repliables du forum. */
    each(root.querySelectorAll("details"), function (d) {
      if (isForumBox(d)) return;
      var sum = d.querySelector(":scope > summary");
      var title = [];
      if (sum) {
        var parts = Array.prototype.map.call(sum.children, function (c) { return c.textContent.trim(); }).filter(Boolean);
        var stb = make("strong", parts.length ? parts.join(" · ") : sum.textContent.replace(/\s+/g, " ").trim());
        title.push(stb);
        sum.parentNode.removeChild(sum);
      }
      var kids = blockify(childNodesOf(d));
      d.parentNode.replaceChild(forumBox(title, kids, null, true), d);
    });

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


    /* Titres en vert (palette du forum), comme sur la vitrine. */
    each(root.querySelectorAll("h2, h3"), function (h) {
      if (h.closest(".ipsRichTextBox__title") || h.closest("summary")) return;
      if (!h.textContent.trim()) return;
      var s = colorSpan("green");
      while (h.firstChild) s.appendChild(h.firstChild);
      h.appendChild(s);
    });

    /* Séparateur avant chaque grande section (h2), sauf le titre de l’article. */
    (function () {
      var first = root.querySelector("h2");
      function outside(list) {
        return Array.prototype.filter.call(list, function (h) { return !h.closest(".ipsRichTextBox"); });
      }
      /* Certaines pages (créations) découpent leurs grandes sections en h3, sans h2. */
      var sections = outside(root.querySelectorAll("h2"));
      if (sections.length <= 1) sections = sections.concat(outside(root.querySelectorAll("h3")));
      sections.forEach(function (h) {
        if (h === first) return;
        var prev = h.previousElementSibling;
        if (prev && prev.tagName === "HR") return;
        h.parentNode.insertBefore(make("hr"), h);
      });
    })();

    /* Légendes centrées sous les images. */
    each(root.querySelectorAll("p"), function (p) {
      var only = p.children.length === 1 && p.children[0].tagName === "EM" && p.textContent.trim() === p.children[0].textContent.trim();
      var prev = p.previousElementSibling;
      var afterImg = prev && (prev.tagName === "IMG" || (prev.querySelector && prev.querySelector("img") && !prev.textContent.trim()));
      if (only && afterImg) {
        p.setAttribute("style", "text-align: center;");
      }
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
        if (isForumBox(el) || (el.parentNode.nodeType === 1 && isForumBox(el.parentNode) && el.classList.contains("ipsRichTextBox__title"))) return;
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
    each(root.querySelectorAll("span"), function (s) {
      if (s.hasAttribute("data-i-color") || s.hasAttribute("data-ips-font-size")) return;
      replaceWithChildren(s);
    });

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
    root.appendChild(make("hr"));
    root.appendChild(forumBox([], [end], null, false));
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
