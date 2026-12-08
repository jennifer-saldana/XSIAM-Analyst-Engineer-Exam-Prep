(function () {
  "use strict";

  var DATA = window.STUDY_DATA;
  var app = document.getElementById("app");
  var STORE_KEY = "xsiam-analyst-progress-v1";

  /* ---------- helpers ---------- */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "style") node.style.cssText = v; // CSSOM assignment is allowed under the page CSP
        else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) node.appendChild(x); });
      else node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function mount() {
    app.textContent = "";
    for (var i = 0; i < arguments.length; i++) app.appendChild(arguments[i]);
    window.scrollTo(0, 0);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function domainById(id) {
    return DATA.domains.filter(function (d) { return d.id === id; })[0];
  }

  function domainLabel(d) {
    return d.id === 0 ? d.title : "Domain " + d.id + ": " + d.title;
  }

  function pct(n, total) { return total ? Math.round((n / total) * 100) : 0; }

  function bar(value, cls) {
    return el("div", { class: "bar " + (cls || ""), role: "img", "aria-label": value + " percent" },
      el("i", { style: "width:" + Math.max(0, Math.min(100, value)) + "%" }));
  }

  /* ---------- storage ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var s = raw ? JSON.parse(raw) : {};
      return {
        known: s.known && typeof s.known === "object" ? s.known : {},
        history: Array.isArray(s.history) ? s.history : [],
        missed: s.missed && typeof s.missed === "object" ? s.missed : {}
      };
    } catch (e) {
      return { known: {}, history: [], missed: {} };
    }
  }

  function save(state) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }

  var store = load();

  function domainCardIds(did) {
    var ids = [];
    DATA.flashcards.forEach(function (c, i) { if (did === "all" || c.d === did) ids.push(i); });
    return ids;
  }

  function domainQuestionIds(did) {
    var ids = [];
    DATA.questions.forEach(function (q, i) { if (did === "all" || q.d === did) ids.push(i); });
    return ids;
  }

  function knownCount(ids) {
    return ids.filter(function (i) { return store.known[i]; }).length;
  }

  function domainSelect(id, includeAll) {
    var sel = el("select", { id: id });
    if (includeAll) sel.appendChild(el("option", { value: "all", text: "All domains" }));
    DATA.domains.forEach(function (d) {
      sel.appendChild(el("option", { value: String(d.id), text: domainLabel(d) }));
    });
    return sel;
  }

  function parseDomain(v) { return v === "all" ? "all" : parseInt(v, 10); }

  /* ---------- views ---------- */
  function viewHome() {
    var allCards = domainCardIds("all");
    var hist = store.history;
    var best = hist.length ? Math.max.apply(null, hist.map(function (h) { return pct(h.score, h.total); })) : null;

    var cards = DATA.domains.map(function (d) {
      var cids = domainCardIds(d.id);
      var k = knownCount(cids);
      return el("div", { class: "card domain-card" },
        d.weight ? el("span", { class: "weight", text: d.weight + "% of exam" }) : el("span", { class: "weight", text: "Supporting" }),
        el("h3", { text: domainLabel(d) }),
        el("p", { class: "muted small", text: d.objectives.length + " objectives, " + cids.length + " flashcards, " + domainQuestionIds(d.id).length + " questions" }),
        bar(pct(k, cids.length), "good"),
        el("p", { class: "small muted", text: k + " of " + cids.length + " flashcards known" }),
        el("div", { class: "row" },
          el("a", { class: "btn", href: "#/study/" + d.id, text: "Study" }),
          el("a", { class: "btn secondary", href: "#/flashcards/" + d.id, text: "Flashcards" }),
          el("a", { class: "btn secondary", href: "#/quiz/" + d.id, text: "Quiz" })
        )
      );
    });

    mount(
      el("section", { class: "hero" },
        el("h1", { text: "Palo Alto Networks Certified XSIAM Analyst" }),
        el("p", { text: "Study guide built from the August 2025 exam blueprint. Read the notes for each domain, drill with flashcards, and test yourself with quizzes. Your progress is saved in this browser." }),
        el("div", { class: "row" },
          el("a", { class: "btn secondary", href: "#/study", text: "Start studying" }),
          el("a", { class: "btn secondary", href: "#/quiz", text: "Take a quiz" })
        )
      ),
      el("div", { class: "grid grid-3", style: "margin-top:12px" },
        el("div", { class: "card" }, el("div", { class: "stat", text: knownCount(allCards) + " / " + allCards.length }), el("div", { class: "muted", text: "Flashcards known" })),
        el("div", { class: "card" }, el("div", { class: "stat", text: String(hist.length) }), el("div", { class: "muted", text: "Quizzes taken" })),
        el("div", { class: "card" }, el("div", { class: "stat", text: best === null ? "-" : best + "%" }), el("div", { class: "muted", text: "Best quiz score" }))
      ),
      el("h2", { text: "Exam domains" }),
      el("div", { class: "grid" }, cards)
    );
  }

  function viewStudyIndex() {
    mount(
      el("h1", { text: "Study" }),
      el("p", { class: "muted", text: "The exam domains and weights come straight from the datasheet blueprint. Spend time in proportion to the weight." }),
      el("div", { class: "grid" }, DATA.domains.map(function (d) {
        return el("div", { class: "card domain-card" },
          d.weight ? el("span", { class: "weight", text: d.weight + "%" }) : el("span", { class: "weight", text: "Supporting" }),
          el("h3", { text: domainLabel(d) }),
          el("ul", { class: "objectives small" }, d.objectives.map(function (o) {
            return el("li", { text: (o.id === "SO" ? "" : o.id + " ") + o.text });
          })),
          el("a", { class: "btn", href: "#/study/" + d.id, text: "Open notes" })
        );
      }))
    );
  }

  function viewStudyDomain(id) {
    var d = domainById(id);
    if (!d) return viewNotFound();
    var idx = DATA.domains.indexOf(d);
    var prev = DATA.domains[idx - 1];
    var next = DATA.domains[idx + 1];

    mount(
      el("p", { class: "small" }, el("a", { href: "#/study", text: "All domains" })),
      el("h1", { text: domainLabel(d) }),
      d.weight ? el("span", { class: "weight", text: d.weight + "% of exam" }) : null,
      el("div", { class: "card" },
        el("h3", { text: "Blueprint objectives", style: "margin-top:0" }),
        el("ul", { class: "objectives" }, d.objectives.map(function (o) {
          return el("li", { text: (o.id === "SO" ? "" : o.id + " ") + o.text });
        }))
      ),
      d.notes.map(function (n, i) {
        var attrs = { class: "sec notes" };
        if (i === 0) attrs.open = true;
        return el("details", attrs,
          el("summary", { text: n.h }),
          el("div", null,
            el("ul", null, n.items.map(function (t) { return el("li", { text: t }); })),
            n.code ? el("pre", null, el("code", { text: n.code })) : null
          )
        );
      }),
      el("div", { class: "row" },
        el("a", { class: "btn", href: "#/flashcards/" + d.id, text: "Practice flashcards" }),
        el("a", { class: "btn", href: "#/quiz/" + d.id, text: "Take this quiz" })
      ),
      el("div", { class: "row between" },
        prev ? el("a", { class: "btn secondary", href: "#/study/" + prev.id, text: "Previous: " + prev.title }) : el("span"),
        next ? el("a", { class: "btn secondary", href: "#/study/" + next.id, text: "Next: " + next.title }) : el("span")
      )
    );
  }

  /* ----- flashcards ----- */
  var fc = { deck: [], pos: 0, flipped: false, domain: "all", unknownOnly: false };

  function buildDeck() {
    var ids = domainCardIds(fc.domain);
    if (fc.unknownOnly) ids = ids.filter(function (i) { return !store.known[i]; });
    fc.deck = shuffle(ids);
    fc.pos = 0;
    fc.flipped = false;
  }

  function viewFlashcards(domainArg) {
    fc.domain = domainArg === undefined ? "all" : domainArg;
    fc.unknownOnly = false;
    buildDeck();
    renderFlashcards();
  }

  function renderFlashcards() {
    var sel = domainSelect("fc-domain", true);
    sel.value = String(fc.domain);
    sel.addEventListener("change", function () {
      fc.domain = parseDomain(sel.value);
      buildDeck();
      renderFlashcards();
    });

    var unk = el("input", { type: "checkbox", id: "fc-unknown" });
    unk.checked = fc.unknownOnly;
    unk.addEventListener("change", function () {
      fc.unknownOnly = unk.checked;
      buildDeck();
      renderFlashcards();
    });

    var controls = el("div", { class: "row" },
      el("label", { for: "fc-domain", text: "Domain" }), sel,
      el("label", null, unk, " Hide cards I know"),
      el("button", { class: "secondary", text: "Shuffle", onclick: function () { buildDeck(); renderFlashcards(); } })
    );

    var body;
    if (!fc.deck.length) {
      body = el("div", { class: "card" },
        el("p", { text: fc.unknownOnly ? "No unknown cards left in this set. Nice work." : "No cards in this set." })
      );
    } else {
      var idx = fc.deck[fc.pos];
      var card = DATA.flashcards[idx];
      var k = knownCount(domainCardIds(fc.domain));
      var total = domainCardIds(fc.domain).length;

      body = el("div", null,
        el("div", { class: "row between" },
          el("span", { class: "muted", text: "Card " + (fc.pos + 1) + " of " + fc.deck.length }),
          el("span", { class: "muted", text: k + " of " + total + " known in this set" })
        ),
        el("div", { class: "flash" },
          el("button", {
            class: "flash-card" + (fc.flipped ? " back" : ""),
            "aria-live": "polite",
            onclick: function () { fc.flipped = !fc.flipped; renderFlashcards(); }
          },
            el("span", null,
              el("span", { class: "tag", text: (fc.flipped ? "Answer" : "Question") + " - " + domainLabel(domainById(card.d)) }),
              fc.flipped ? card.a : card.q
            )
          )
        ),
        el("p", { class: "muted small", text: "Click the card (or press Space) to flip. Use the left and right arrow keys to move." }),
        el("div", { class: "row" },
          el("button", { class: "secondary", text: "Previous", disabled: fc.pos === 0, onclick: function () { moveCard(-1); } }),
          el("button", { class: "danger", text: "Still learning", onclick: function () { markCard(idx, false); } }),
          el("button", { text: "I know this", onclick: function () { markCard(idx, true); } }),
          el("button", { class: "secondary", text: "Next", disabled: fc.pos >= fc.deck.length - 1, onclick: function () { moveCard(1); } })
        )
      );
    }

    mount(el("h1", { text: "Flashcards" }), controls, body);
  }

  function moveCard(delta) {
    var np = fc.pos + delta;
    if (np < 0 || np >= fc.deck.length) return;
    fc.pos = np;
    fc.flipped = false;
    renderFlashcards();
  }

  function markCard(idx, known) {
    if (known) store.known[idx] = true; else delete store.known[idx];
    save(store);
    if (fc.pos < fc.deck.length - 1) {
      fc.pos += 1;
      fc.flipped = false;
    }
    renderFlashcards();
  }

  /* ----- quiz ----- */
  var qz = null;

  function viewQuizSetup(domainArg) {
    qz = null;
    var sel = domainSelect("qz-domain", true);
    sel.value = domainArg === undefined ? "all" : String(domainArg);
    var count = el("input", { type: "number", id: "qz-count", min: "5", max: "50", value: "10" });
    var missedIds = Object.keys(store.missed).map(Number);

    function start(ids, label) {
      if (!ids.length) return;
      qz = { ids: shuffle(ids), i: 0, score: 0, answers: [], label: label, locked: false, picked: null, opts: null };
      renderQuestion();
    }

    mount(
      el("h1", { text: "Quizzes" }),
      el("div", { class: "card" },
        el("h3", { text: "Custom quiz", style: "margin-top:0" }),
        el("div", { class: "row" },
          el("label", { for: "qz-domain", text: "Domain" }), sel,
          el("label", { for: "qz-count", text: "Questions" }), count
        ),
        el("button", {
          text: "Start quiz",
          onclick: function () {
            var did = parseDomain(sel.value);
            var n = Math.max(5, Math.min(50, parseInt(count.value, 10) || 10));
            var ids = shuffle(domainQuestionIds(did)).slice(0, n);
            start(ids, did === "all" ? "All domains" : domainLabel(domainById(did)));
          }
        })
      ),
      el("div", { class: "card" },
        el("h3", { text: "Mock exam", style: "margin-top:0" }),
        el("p", { class: "muted", text: "Every question across all domains, in random order." }),
        el("button", { text: "Start mock exam (" + DATA.questions.length + " questions)", onclick: function () { start(domainQuestionIds("all"), "Mock exam"); } })
      ),
      el("div", { class: "card" },
        el("h3", { text: "Review missed questions", style: "margin-top:0" }),
        el("p", { class: "muted", text: missedIds.length ? missedIds.length + " questions you have missed before." : "Questions you get wrong will show up here." }),
        el("button", { class: "secondary", text: "Practice missed questions", disabled: !missedIds.length, onclick: function () { start(missedIds, "Missed questions"); } })
      )
    );
  }

  function renderQuestion() {
    var qid = qz.ids[qz.i];
    var q = DATA.questions[qid];
    if (!qz.opts) {
      qz.opts = shuffle(q.options.map(function (t, idx) { return { text: t, correct: idx === q.answer }; }));
      qz.locked = false;
      qz.picked = null;
    }

    var buttons = qz.opts.map(function (o, idx) {
      var cls = "option";
      if (qz.locked) {
        if (o.correct) cls += " correct";
        else if (idx === qz.picked) cls += " wrong";
      }
      return el("button", { class: cls, disabled: qz.locked, onclick: function () { choose(idx); } },
        String.fromCharCode(65 + idx) + ". " + o.text);
    });

    var last = qz.i === qz.ids.length - 1;
    var feedback = null;
    if (qz.locked) {
      var ok = qz.opts[qz.picked].correct;
      feedback = el("div", { class: "feedback " + (ok ? "ok" : "no"), role: "status" },
        el("strong", { text: ok ? "Correct. " : "Incorrect. " }), q.why);
    }

    mount(
      el("div", { class: "row between" },
        el("span", { class: "muted", text: qz.label }),
        el("span", { class: "muted", text: "Question " + (qz.i + 1) + " of " + qz.ids.length })
      ),
      bar(pct(qz.i, qz.ids.length)),
      el("div", { class: "card" },
        el("p", null, el("strong", { text: q.q })),
        buttons,
        feedback,
        qz.locked ? el("button", { text: last ? "See results" : "Next question", onclick: nextQuestion }) : null
      ),
      el("button", { class: "secondary", text: "Quit quiz", onclick: function () { if (window.confirm("Quit this quiz? Your answers will not be saved.")) viewQuizSetup(); } })
    );
  }

  function choose(idx) {
    if (qz.locked) return;
    var qid = qz.ids[qz.i];
    var ok = qz.opts[idx].correct;
    qz.locked = true;
    qz.picked = idx;
    if (ok) {
      qz.score += 1;
      if (store.missed[qid]) {
        store.missed[qid] -= 1;
        if (store.missed[qid] <= 0) delete store.missed[qid];
      }
    } else {
      store.missed[qid] = (store.missed[qid] || 0) + 1;
    }
    qz.answers.push({ qid: qid, ok: ok, picked: qz.opts[idx].text, correct: qz.opts.filter(function (o) { return o.correct; })[0].text });
    save(store);
    renderQuestion();
  }

  function nextQuestion() {
    if (qz.i < qz.ids.length - 1) {
      qz.i += 1;
      qz.opts = null;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    store.history.push({ date: new Date().toISOString(), label: qz.label, score: qz.score, total: qz.ids.length });
    if (store.history.length > 100) store.history = store.history.slice(-100);
    save(store);

    var p = pct(qz.score, qz.ids.length);
    var wrong = qz.answers.filter(function (a) { return !a.ok; });

    mount(
      el("h1", { text: "Results" }),
      el("div", { class: "card" },
        el("div", { class: "stat", text: qz.score + " / " + qz.ids.length + " (" + p + "%)" }),
        bar(p, p >= 70 ? "good" : ""),
        el("p", { class: "muted", text: qz.label + (p >= 70 ? ". Solid result, keep drilling the weaker areas." : ". Review the notes for the questions you missed, then try again.") })
      ),
      el("div", { class: "row" },
        el("button", { text: "New quiz", onclick: function () { viewQuizSetup(); } }),
        el("a", { class: "btn secondary", href: "#/study", text: "Back to study notes" })
      ),
      el("h2", { text: wrong.length ? "Questions to review (" + wrong.length + ")" : "No missed questions" }),
      wrong.map(function (a) {
        var q = DATA.questions[a.qid];
        return el("div", { class: "review-item no" },
          el("p", null, el("strong", { text: q.q })),
          el("p", { class: "small", text: "Your answer: " + a.picked }),
          el("p", { class: "small", text: "Correct answer: " + a.correct }),
          el("p", { class: "small muted", text: q.why })
        );
      })
    );
  }

  /* ----- progress ----- */
  function viewProgress() {
    var rows = DATA.domains.map(function (d) {
      var cids = domainCardIds(d.id);
      var qids = domainQuestionIds(d.id);
      var missed = qids.filter(function (i) { return store.missed[i]; }).length;
      return el("tr", null,
        el("td", { text: domainLabel(d) }),
        el("td", { text: knownCount(cids) + " / " + cids.length }),
        el("td", { text: missed + " / " + qids.length })
      );
    });

    var hist = store.history.slice().reverse().slice(0, 15).map(function (h) {
      return el("tr", null,
        el("td", { text: new Date(h.date).toLocaleString() }),
        el("td", { text: h.label }),
        el("td", { text: h.score + " / " + h.total + " (" + pct(h.score, h.total) + "%)" })
      );
    });

    mount(
      el("h1", { text: "Progress" }),
      el("div", { class: "card" },
        el("table", null,
          el("thead", null, el("tr", null, el("th", { text: "Domain" }), el("th", { text: "Flashcards known" }), el("th", { text: "Questions currently missed" }))),
          el("tbody", null, rows)
        )
      ),
      el("h2", { text: "Recent quizzes" }),
      hist.length
        ? el("div", { class: "card" }, el("table", null,
            el("thead", null, el("tr", null, el("th", { text: "Date" }), el("th", { text: "Quiz" }), el("th", { text: "Score" }))),
            el("tbody", null, hist)))
        : el("p", { class: "muted", text: "No quizzes taken yet." }),
      el("div", { class: "row" },
        el("button", {
          class: "danger",
          text: "Reset all progress",
          onclick: function () {
            if (window.confirm("Reset all flashcard and quiz progress in this browser?")) {
              store = { known: {}, history: [], missed: {} };
              save(store);
              viewProgress();
            }
          }
        })
      )
    );
  }

  function viewNotFound() {
    mount(el("h1", { text: "Page not found" }), el("a", { class: "btn", href: "#/", text: "Go home" }));
  }

  /* ---------- router ---------- */
  function route() {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var page = parts[0] || "home";
    var arg = parts[1] !== undefined && parts[1] !== "" ? parseInt(parts[1], 10) : undefined;
    if (arg !== undefined && isNaN(arg)) arg = undefined;
    if (arg !== undefined && !domainById(arg)) { viewNotFound(); return; }

    document.querySelectorAll("nav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === page);
    });

    if (page === "home") viewHome();
    else if (page === "study") (arg === undefined ? viewStudyIndex() : viewStudyDomain(arg));
    else if (page === "flashcards") viewFlashcards(arg);
    else if (page === "quiz") viewQuizSetup(arg);
    else if (page === "progress") viewProgress();
    else viewNotFound();
  }

  document.addEventListener("keydown", function (e) {
    if (!/^#\/flashcards/.test(location.hash)) return;
    var tag = e.target && e.target.tagName;
    if (tag === "SELECT" || tag === "INPUT") return;
    if (e.key === "ArrowRight") { moveCard(1); }
    else if (e.key === "ArrowLeft") { moveCard(-1); }
  });

  window.addEventListener("hashchange", route);
  route();
})();
