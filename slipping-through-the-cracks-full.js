/* Slipping Through the Cracks: the full audit.
   Content: slipping-through-the-cracks-full-data.js (questions and results copy)
            slipping-through-the-cracks-data.js      (archetype copy, shared with the short quiz)
   Name, word and email are carried over from the short quiz when available:
     1. from the link: ?n=Cata&t=members&e=name@example.com  (e is removed from the address bar at once)
     2. from this browser, if they took the short quiz on the same device
   Anything still missing is asked once. */
(function () {
  "use strict";

  var F = window.STTCF, S = F.settings;
  var ARCH = (window.CXQ && window.CXQ.archetypes) || {};
  var app = document.getElementById("hips-app");
  var stage = document.getElementById("hips-stage");
  var params = new URLSearchParams(window.location.search);
  var STATES = ["notyet", "people", "designed"];
  var ITEMS = [];
  F.stages.forEach(function (st, si) { st.items.forEach(function (it) { ITEMS.push({ stage: si, layer: it.layer, text: it.text }); }); });

  /* ---------- who is this? ---------- */
  function loadProfile() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem("sttc_profile") || "{}") || {}; } catch (e) {}
    if (params.get("n")) p.name = params.get("n");
    var t = resolveTerm(params.get("t"));
    if (t !== null) p.term = t;
    if (window.__sttcEmail) p.email = window.__sttcEmail;
    if (typeof p.term !== "number" || !F.terms[p.term]) p.term = null;
    return p;
  }
  function resolveTerm(v) {
    if (v === null || v === undefined || v === "") return null;
    if (/^\d$/.test(v)) return F.terms[+v] ? +v : null;
    var w = String(v).toLowerCase().trim();
    for (var i = 0; i < F.terms.length; i++) if (F.terms[i].plural === w || F.terms[i].singular === w) return i;
    return null;
  }
  function saveProfile() {
    try { localStorage.setItem("sttc_profile", JSON.stringify(state.profile)); } catch (e) {}
  }

  var state = { profile: loadProfile(), answers: new Array(ITEMS.length).fill(null), notes: "", screen: "intro" };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function fill(str) {
    var w = F.terms[state.profile.term === null ? 0 : state.profile.term];
    var out = String(str)
      .replace(/\{Plural\}/g, cap(w.plural)).replace(/\{plural\}/g, w.plural)
      .replace(/\{Singular\}/g, cap(w.singular)).replace(/\{singular\}/g, w.singular)
      .replace(/\{possessive\}|\[possessive\]/g, w.plural + "'")
      .replace(/\[singular\]/g, w.singular).replace(/\[term\]/g, w.plural)
      .replace(/\{name\}/g, state.profile.name || "");
    return out.replace(/(^|[.!?]\s+)([a-z])/g, function (m, p, ch) { return p + ch.toUpperCase(); });
  }
  function render(html, mode) {
    stage.className = "section hips-stage " + (mode === "light" ? "hips-stage--light" : "section--navy");
    app.innerHTML = html;
    var top = stage.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    var f = app.querySelector("[data-autofocus]");
    if (f) f.focus({ preventScroll: true });
  }
  function needsSetup() { return !state.profile.name || state.profile.term === null; }

  /* ---------- intro ---------- */
  function showIntro() {
    state.screen = "intro";
    var I = F.intro, named = !!state.profile.name;
    render(
      '<div class="hips-intro">' +
        '<span class="caption hips-caption">' + esc(I.eyebrow) + '</span>' +
        '<h1>' + esc(named ? fill(I.headlineNamed) : I.headline) + '</h1>' +
        '<p class="lead">' + esc(I.body) + '</p>' +
        '<button class="btn btn-sage" id="fa-start" data-autofocus>' + esc(I.button) + ' &rarr;</button>' +
        '<p class="hips-meta">' + esc(I.meta) + '</p>' +
      '</div>'
    );
    document.getElementById("fa-start").onclick = function () { needsSetup() ? showSetup() : showStage(0); };
  }

  /* ---------- setup: only what we don't already know ---------- */
  function showSetup() {
    state.screen = "setup";
    var P = state.profile, U = F.setup;
    var nameField = P.name ? "" :
      '<div class="hips-field"><label for="fa-name">' + esc(U.nameLabel) + '</label><input type="text" id="fa-name" autocomplete="given-name"></div>';
    var termField = P.term !== null ? "" :
      '<p class="fa-setup-q">' + esc(U.termText) + '</p><div class="hips-options hips-options--list fa-terms">' +
      F.terms.map(function (w, i) { return '<button class="hips-option" data-term="' + i + '"><span class="hips-key">' + "ABCDEF"[i] + '</span><span class="hips-label">' + esc(cap(w.plural)) + '</span></button>'; }).join("") +
      '</div>';
    render(
      '<div class="hips-question-wrap">' +
        '<h2 data-autofocus tabindex="-1">' + esc(U.headline) + '</h2>' +
        '<div class="hips-form fa-setup">' + nameField + termField +
          '<p class="hips-error" id="fa-err" role="alert" hidden></p>' +
          '<button class="btn btn-sage" id="fa-setup-next">Continue &rarr;</button></div>' +
        '<p class="hips-backrow"><button class="hips-link" id="fa-back">&larr; Back</button></p>' +
      '</div>'
    );
    var chosen = null;
    app.querySelectorAll("[data-term]").forEach(function (b) {
      b.onclick = function () {
        chosen = +b.dataset.term;
        app.querySelectorAll("[data-term]").forEach(function (x) { x.classList.toggle("is-selected", x === b); });
      };
    });
    document.getElementById("fa-back").onclick = showIntro;
    document.getElementById("fa-setup-next").onclick = function () {
      var nm = document.getElementById("fa-name");
      if (nm && !nm.value.trim()) return err("Please add your first name.");
      if (P.term === null && chosen === null) return err("Please choose the word you use.");
      if (nm) P.name = nm.value.trim();
      if (P.term === null) P.term = chosen;
      saveProfile();
      showStage(0);
    };
    function err(m) { var e = document.getElementById("fa-err"); e.textContent = m; e.hidden = false; }
  }

  /* ---------- one screen per stage, four statements each ---------- */
  function showStage(si) {
    state.screen = si;
    var st = F.stages[si], first = 0;
    for (var k = 0; k < si; k++) first += F.stages[k].items.length;
    var pct = Math.round((si / F.stages.length) * 100);

    var rows = st.items.map(function (it, j) {
      var idx = first + j, cur = state.answers[idx];
      return '<div class="fa-item" role="group" aria-labelledby="fa-q' + idx + '">' +
        '<p class="fa-item__text" id="fa-q' + idx + '">' + esc(fill(it.text)) + '</p>' +
        '<div class="fa-seg">' + S.scale.map(function (o, v) {
          return '<button class="fa-seg__btn' + (cur === v ? " is-selected" : "") + '" data-idx="' + idx + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + esc(o.label) + '</button>';
        }).join("") + '</div></div>';
    }).join("");

    render(
      '<div class="hips-question-wrap fa-stage">' +
        '<div class="hips-progress">' +
          '<div class="hips-progress__label"><span>Stage ' + (si + 1) + ' of ' + F.stages.length + '</span><span>' + pct + '%</span></div>' +
          '<div class="hips-progress__track"><div class="hips-progress__fill" style="width:' + pct + '%"></div></div></div>' +
        '<span class="caption hips-caption">' + (si + 1) + ' &middot; ' + esc(st.label) + '</span>' +
        '<h2 class="hips-question" data-autofocus tabindex="-1">' + esc(st.name) + '</h2>' +
        '<p class="hips-hint fa-context">' + esc(fill(st.context)) + '</p>' +
        (si === 0 ? '<p class="fa-scalehelp">' + esc(F.scaleHelp) + '</p>' : '') +
        '<div class="fa-items">' + rows + '</div>' +
        '<div class="hips-nav">' +
          '<button class="hips-link" id="fa-back">&larr; Back</button>' +
          '<button class="btn btn-sage" id="fa-next" disabled>' + (si === F.stages.length - 1 ? "Almost done" : "Next stage") + ' &rarr;</button>' +
        '</div>' +
      '</div>'
    );
    function refresh() {
      var done = st.items.every(function (_, j) { return state.answers[first + j] !== null; });
      document.getElementById("fa-next").disabled = !done;
    }
    app.querySelectorAll(".fa-seg__btn").forEach(function (b) {
      b.onclick = function () {
        var idx = +b.dataset.idx, v = +b.dataset.v;
        state.answers[idx] = v;
        app.querySelectorAll('.fa-seg__btn[data-idx="' + idx + '"]').forEach(function (x) {
          var on = +x.dataset.v === v; x.classList.toggle("is-selected", on); x.setAttribute("aria-pressed", on);
        });
        refresh();
      };
    });
    refresh();
    document.getElementById("fa-back").onclick = function () {
      if (si > 0) showStage(si - 1); else if (needsSetupWasShown) showSetup(); else showIntro();
    };
    document.getElementById("fa-next").onclick = function () {
      if (si < F.stages.length - 1) showStage(si + 1); else showFinish();
    };
  }
  var needsSetupWasShown = needsSetup();

  /* ---------- finish: notes + email only if unknown ---------- */
  function showFinish() {
    state.screen = "finish";
    var X = F.finish, P = state.profile;
    var emailBlock = P.email
      ? '<p class="fa-sending" id="fa-sending">' + esc(X.sendingTo) + ' <strong>' + esc(P.email) + '</strong>. <button class="hips-link fa-inline" id="fa-change">' + esc(X.notYou) + '</button></p>'
      : emailField("");
    render(
      '<div class="hips-question-wrap">' +
        '<span class="caption hips-caption">Last step</span>' +
        '<h2 data-autofocus tabindex="-1">' + esc(X.headline) + '</h2>' +
        '<p class="hips-hint">' + esc(X.hint) + '</p>' +
        '<form class="hips-form fa-finish" id="fa-form" novalidate>' +
          '<textarea id="fa-notes" class="cxq-textarea fa-notes" rows="4">' + esc(state.notes) + '</textarea>' +
          '<div id="fa-email-wrap">' + emailBlock + '</div>' +
          '<input class="hips-hp" type="text" id="fa-website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<p class="hips-error" id="fa-err" role="alert" hidden></p>' +
          '<button class="btn btn-sage" type="submit">' + esc(X.button) + ' &rarr;</button>' +
        '</form>' +
        '<p class="hips-backrow"><button class="hips-link" id="fa-back">&larr; Back</button></p>' +
      '</div>'
    );
    function emailField(v) {
      return '<div class="hips-field"><label for="fa-email">' + esc(X.emailLabel) + '</label><input type="email" id="fa-email" autocomplete="email" value="' + esc(v) + '"></div>';
    }
    var ch = document.getElementById("fa-change");
    if (ch) ch.onclick = function (e) { e.preventDefault(); document.getElementById("fa-email-wrap").innerHTML = emailField(""); document.getElementById("fa-email").focus(); };
    document.getElementById("fa-back").onclick = function () { state.notes = document.getElementById("fa-notes").value; showStage(F.stages.length - 1); };
    document.getElementById("fa-form").onsubmit = function (e) {
      e.preventDefault();
      state.notes = document.getElementById("fa-notes").value.trim();
      var em = document.getElementById("fa-email");
      if (em) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) {
          var r = document.getElementById("fa-err"); r.textContent = "Please add a valid email."; r.hidden = false; return;
        }
        P.email = em.value.trim();
      }
      saveProfile();
      if (document.getElementById("fa-website").value) { showResults(); return; }   // honeypot
      var b = this.querySelector("button[type=submit]"); b.disabled = true; b.textContent = "Building your results...";
      submit().then(showResults);
    };
  }

  /* ---------- scoring ---------- */
  function counts(a) {
    return { designed: a.filter(function (v) { return v === 2; }).length,
             people:   a.filter(function (v) { return v === 1; }).length,
             notyet:   a.filter(function (v) { return v === 0; }).length };
  }
  function pctFor(filter) {
    var sum = 0, n = 0;
    ITEMS.forEach(function (it, i) { if (filter(it)) { sum += state.answers[i]; n++; } });
    return n ? Math.round((sum / (2 * n)) * 100) : 0;
  }
  function band(p) { var b = S.bands[0]; S.bands.forEach(function (x) { if (p >= x.min) b = x; }); return b; }
  function archetype(a) {
    var n = counts(a), N = a.length;
    var D = n.designed / N, P = n.people / N, Z = n.notyet / N;
    var rel = pctFor(function (it) { return /pr|ec|sm/.test(it.layer); }) / 100;
    var struct = pctFor(function (it) { return /bb|id/.test(it.layer); }) / 100;
    if (D >= 0.65 && Z <= 0.1) return "The Compounding Organisation";
    if (D >= 0.45) return "The Intentional Designer";
    if (P >= 0.42) return "The Instinctive Deliverer";
    if (rel >= 0.45 && rel - struct >= 0.15) return "The Natural Connector";
    if (struct >= 0.5) return "The Careful Builder";
    return "The Emerging Architect";
  }
  function mix(filter) {
    var m = { designed: 0, people: 0, notyet: 0 };
    ITEMS.forEach(function (it, i) { if (filter(it)) m[STATES[state.answers[i]]]++; });
    return m;
  }
  function bar(m) {
    var total = m.designed + m.people + m.notyet;
    return '<div class="fa-bar" aria-hidden="true">' + ["designed", "people", "notyet"].map(function (k) {
      return m[k] ? '<span class="fa-bar__seg fa-bar__seg--' + k + '" style="flex:' + m[k] + '"></span>' : "";
    }).join("") + '</div><p class="fa-bar__key">' + m.designed + ' designed in &middot; ' + m.people + ' on your people &middot; ' + m.notyet + ' not yet <span class="fa-bar__of">(of ' + total + ')</span></p>';
  }

  /* ---------- results ---------- */
  function code() { return state.profile.term + "-" + state.answers.join(""); }
  function resultsUrl() {
    return window.location.origin + window.location.pathname + "?r=" + code() + (state.profile.name ? "&n=" + encodeURIComponent(state.profile.name) : "");
  }
  function showResults() {
    state.screen = "results";
    try { history.replaceState(null, "", "?r=" + code() + (state.profile.name ? "&n=" + encodeURIComponent(state.profile.name) : "")); } catch (e) {}
    var R = F.results, a = state.answers, n = counts(a), arch = archetype(a), A = ARCH[arch] || { headline: "", description: "" };
    var name = state.profile.name;

    var stagesHtml = F.stages.map(function (st, si) {
      var p = pctFor(function (it) { return it.stage === si; }), b = band(p);
      return '<article class="fa-row">' +
        '<div class="fa-row__head"><div><span class="fa-row__label">' + (si + 1) + ' &middot; ' + esc(st.label) + '</span>' +
        '<h3>' + esc(st.name) + '</h3></div><span class="fa-band fa-band--' + b.key + '">' + esc(b.label) + '</span></div>' +
        bar(mix(function (it) { return it.stage === si; })) +
        '<p>' + esc(fill(st.bandText[b.key])) + '</p></article>';
    }).join("");

    var layerKeys = Object.keys(F.layers).map(function (k) {
      return { k: k, p: pctFor(function (it) { return it.layer === k; }) };
    }).sort(function (x, y) { return x.p - y.p; });

    var layersHtml = layerKeys.map(function (L, i) {
      var b = band(L.p), info = F.layers[L.k], copy = F.layerCopy[L.k][b.key];
      return '<article class="hips-suspect fa-layer">' +
        '<div class="fa-row__head"><div>' + (i === 0 ? '<span class="hips-suspect__num">Biggest opportunity</span>' : '') +
        '<h3>' + esc(info.name) + '</h3><p class="fa-layer__sub">' + esc(info.subtitle) + '</p></div>' +
        '<span class="fa-band fa-band--' + b.key + '">' + esc(b.label) + '</span></div>' +
        bar(mix(function (it) { return it.layer === L.k; })) +
        '<p>' + esc(fill(copy.text)) + '</p>' +
        '<div class="hips-suspect__investigate"><span class="caption hips-suspect__label">' + esc(R.thinkLabel) + '</span><p>' + esc(fill(copy.question)) + '</p></div>' +
      '</article>';
    }).join("");

    render(
      '<div class="hips-results">' +
        '<div class="hips-results__head">' +
          '<span class="caption">' + (name ? esc(name) + ', your' : 'Your') + ' full audit</span>' +
          '<h1 data-autofocus tabindex="-1">' + esc(arch) + '</h1>' +
          '<p class="lead cxq-archhead">' + esc(fill(A.headline)) + '</p>' +
          '<p>' + esc(fill(A.description)) + '</p>' +
        '</div>' +
        '<div class="cxq-effort">' +
          '<p class="cxq-effort__count">' + esc(R.effortIntro) + ' <strong>' + n.designed + '</strong> designed in, <strong>' + n.people + '</strong> run on your people and <strong>' + n.notyet + '</strong> not yet designed.</p>' +
          (n.people ? '<p class="cxq-effort__line">' + esc(R.effortLine) + '</p>' : '') +
        '</div>' +
        '<h2 class="cxq-h2">' + esc(R.stagesHeading) + '</h2>' + stagesHtml +
        '<h2 class="cxq-h2">' + esc(R.layersHeading) + '</h2>' + layersHtml +
        '<div class="hips-cta">' +
          '<span class="caption hips-caption">' + esc(R.cta.eyebrow) + '</span>' +
          '<h2>' + esc(R.cta.headline) + '</h2><p>' + esc(R.cta.body) + '</p>' +
          '<a class="btn btn-sage" href="' + esc(S.bookingUrl) + '">' + esc(R.cta.button) + ' &rarr;</a>' +
          (R.cta.leave ? '<p class="cxq-cta-leave">' + esc(R.cta.leave) + '</p>' : '') +
        '</div>' +
        '<p class="hips-ps">' + esc(R.saveNote) + '</p>' +
      '</div>', "light");
  }

  /* ---------- sending ---------- */
  function submit() {
    var P = state.profile, a = state.answers, n = counts(a);
    var stageBands = F.stages.map(function (st, si) { return st.name + ": " + band(pctFor(function (it) { return it.stage === si; })).label; }).join("; ");
    var layerBands = Object.keys(F.layers).map(function (k) { return F.layers[k].name.replace("× ", "") + ": " + band(pctFor(function (it) { return it.layer === k; })).label; }).join("; ");
    var answers = F.stages.map(function (st, si) {
      return st.label + " " + ITEMS.map(function (it, i) { return it.stage === si ? "DPN"[2 - a[i]] : ""; }).join("");
    }).join(" | ");
    var data = {
      name: P.name || "", term: F.terms[P.term].plural,
      cxf_archetype: archetype(a), cxf_designed_count: String(n.designed), cxf_people_count: String(n.people),
      cxf_stage_bands: stageBands, cxf_layer_bands: layerBands, cxf_answers: answers,
      cxf_notes: state.notes, cxf_results_url: resultsUrl()
    };
    if (P.org) data.company = P.org;
    var jobs = [];
    if (S.mailerlite.accountId && S.mailerlite.formId && P.email) {
      var ml = new URLSearchParams(); ml.append("fields[email]", P.email);
      Object.keys(data).forEach(function (k) { if (data[k] !== "") ml.append("fields[" + k + "]", data[k]); });
      ml.append("ml-submit", "1"); ml.append("anticsrf", "true");
      jobs.push(fetch("https://assets.mailerlite.com/jsonp/" + S.mailerlite.accountId + "/forms/" + S.mailerlite.formId + "/subscribe",
        { method: "POST", mode: "no-cors", body: ml }).catch(function () {}));
    }
    if (S.webhookUrl) {
      jobs.push(fetch(S.webhookUrl, { method: "POST", mode: "no-cors",
        body: new URLSearchParams(Object.assign({ email: P.email || "", submitted_at: new Date().toISOString() }, data)) }).catch(function () {}));
    }
    return Promise.race([Promise.all(jobs), new Promise(function (r) { setTimeout(r, 2500); })]);
  }

  /* ---------- start: ?r=TERM-28digits reopens saved results ---------- */
  var m = new RegExp("^(\\d)-([012]{" + ITEMS.length + "})$").exec(params.get("r") || "");
  if (m && F.terms[+m[1]]) {
    state.profile.term = +m[1];
    state.profile.name = params.get("n") || state.profile.name;
    state.answers = m[2].split("").map(Number);
    showResults();
  } else {
    showIntro();
  }
})();
