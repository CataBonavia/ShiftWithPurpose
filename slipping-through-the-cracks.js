/* Slipping Through the Cracks quiz engine. Content lives in slipping-through-the-cracks-data.js
   Uses the same hips-* styles as the Hidden in Plain Sight quiz. */
(function () {
  "use strict";

  var C = window.CXQ;
  var S = C.settings;
  var app = document.getElementById("hips-app");
  var stage = document.getElementById("hips-stage");
  var params = new URLSearchParams(window.location.search);
  var LETTERS = "ABCDEFGH";
  var STATES = ["notyet", "people", "designed"];
  var TOTAL = 2 + C.stages.length;            // term + 7 stages + readiness

  var state = {
    step: -1,                                 // -1 intro, 0 term, 1..7 stages, 8 readiness
    term: null,
    scores: new Array(C.stages.length).fill(null),
    readiness: null,
    person: null
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function t() { return C.terms[state.term === null ? 0 : state.term]; }
  function fill(str) {
    var w = t();
    var out = String(str)
      .replace(/\{Plural\}/g, cap(w.plural)).replace(/\{plural\}/g, w.plural)
      .replace(/\{Singular\}/g, cap(w.singular)).replace(/\{singular\}/g, w.singular)
      .replace(/\{possessive\}|\[possessive\]/g, w.plural + "'")
      .replace(/\[singular\]/g, w.singular)
      .replace(/\[term\]/g, w.plural)
      .replace(/\{name\}/g, state.person ? state.person.first_name : "");
    // capitalise the start of each sentence after the word has been dropped in
    return out.replace(/(^|[.!?]\s+)([a-z])/g, function (m, p, ch) { return p + ch.toUpperCase(); });
  }
  function setStage(mode) {
    stage.className = "section hips-stage " + (mode === "light" ? "hips-stage--light" : "section--navy");
  }
  function render(html, mode) {
    setStage(mode || "dark");
    app.innerHTML = html;
    var top = stage.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    var f = app.querySelector("[data-autofocus]");
    if (f) f.focus({ preventScroll: true });
  }
  function progress(i) {
    var pct = Math.round((i / TOTAL) * 100);
    return '<div class="hips-progress">' +
      '<div class="hips-progress__label"><span>Question ' + (i + 1) + ' of ' + TOTAL + '</span><span>' + pct + '%</span></div>' +
      '<div class="hips-progress__track"><div class="hips-progress__fill" style="width:' + pct + '%"></div></div></div>';
  }

  /* ---------- scoring ---------- */
  function counts(scores) {
    return {
      designed: scores.filter(function (v) { return v === 2; }).length,
      people:   scores.filter(function (v) { return v === 1; }).length,
      notyet:   scores.filter(function (v) { return v === 0; }).length
    };
  }
  // scores are in stage order: s1 Trigger(PR) s2 Research(BB) s3 Decide(EC) s4 Join(ID)
  //                            s5 Engage(CM) s6 Grow(CI) s7 Go On(SM)
  function archetype(a) {
    var n = counts(a);
    var relational = a[0] + a[2] + a[6];      // relevance, confidence, signature
    var structural = a[1] + a[3];             // basics, direction
    if (n.designed >= 6 || (n.designed >= 5 && n.notyet === 0)) return "The Compounding Organisation";
    if (n.designed >= 4) return "The Intentional Designer";
    if (n.people >= 4) return "The Instinctive Deliverer";
    if (relational >= 4 && relational - structural * 1.5 >= 1) return "The Natural Connector";
    if (structural >= 3) return "The Careful Builder";
    return "The Emerging Architect";
  }
  function pickSteps(a) {
    var prio = function (i) { return S.gapPriority.indexOf(C.stages[i].id); };
    var idx = C.stages.map(function (_, i) { return i; });
    var weak = idx.slice().sort(function (x, y) { return (a[x] - a[y]) || (prio(x) - prio(y)); });
    var strong = idx.slice().sort(function (x, y) { return (a[y] - a[x]) || (prio(x) - prio(y)); });
    var first = weak[0], second = weak[1];
    var third = strong.filter(function (i) { return i !== first && i !== second; })[0];
    return [first, second, third];
  }

  /* ---------- screens ---------- */
  function showIntro() {
    state.step = -1;
    render(
      '<div class="hips-intro">' +
        '<span class="caption hips-caption">' + esc(C.intro.eyebrow) + '</span>' +
        '<h1>' + esc(C.intro.headline) + '</h1>' +
        '<p class="lead">' + esc(C.intro.body) + '</p>' +
        '<button class="btn btn-sage" id="hips-start" data-autofocus>' + esc(C.intro.button) + ' &rarr;</button>' +
        '<p class="hips-meta">' + esc(C.intro.meta) + '</p>' +
      '</div>'
    );
    document.getElementById("hips-start").onclick = function () { showStep(0); };
  }

  function optionButton(v, selected, inner) {
    return '<button class="hips-option' + (selected ? " is-selected" : "") + '" data-value="' + v + '" aria-pressed="' + selected + '">' +
      '<span class="hips-key">' + LETTERS[v] + '</span><span class="hips-label">' + inner + '</span></button>';
  }

  function currentValue(i) {
    if (i === 0) return state.term;
    if (i === TOTAL - 1) return state.readiness;
    return state.scores[i - 1];
  }

  function showStep(i) {
    state.step = i;
    var head = "", hint = "", qtext, opts, chosen = currentValue(i);

    if (i === 0) {
      qtext = C.termQuestion.text;
      hint = C.termQuestion.hint;
      opts = C.terms.map(function (w, v) { return optionButton(v, chosen === v, esc(cap(w.plural))); }).join("");
    } else if (i === TOTAL - 1) {
      qtext = C.readiness.text;
      hint = C.readiness.hint;
      opts = C.readiness.options.map(function (o, v) {
        return optionButton(v, chosen === v, '<span class="hips-emoji" aria-hidden="true">' + o.emoji + '</span>' + esc(o.label));
      }).join("");
    } else {
      var st = C.stages[i - 1];
      head = '<span class="caption hips-caption cxq-stagelabel">Stage ' + i + ' of ' + C.stages.length + ' &middot; ' + esc(st.name) + '</span>' +
             '<p class="cxq-context">' + esc(fill(st.context)) + '</p>';
      qtext = fill(st.text);
      hint = i === 1 ? C.stageHint : "";
      opts = S.scale.map(function (o, v) { return optionButton(v, chosen === v, esc(o.label)); }).join("");
    }

    render(
      '<div class="hips-question-wrap">' +
        progress(i) + head +
        '<h2 class="hips-question" id="hips-qtext" tabindex="-1" data-autofocus>' + esc(qtext) + '</h2>' +
        (hint ? '<p class="hips-hint">' + esc(hint) + '</p>' : '') +
        '<div class="hips-options hips-options--list" role="group" aria-labelledby="hips-qtext">' + opts + '</div>' +
        '<div class="hips-nav">' +
          '<button class="hips-link" id="hips-back">&larr; Back</button>' +
          '<button class="btn btn-sage" id="hips-next"' + (chosen === null ? " disabled" : "") + '>Next &rarr;</button>' +
        '</div>' +
      '</div>'
    );
    app.querySelectorAll(".hips-option").forEach(function (b) {
      b.onclick = function () { choose(parseInt(b.dataset.value, 10)); };
    });
    document.getElementById("hips-back").onclick = function () { i === 0 ? showIntro() : showStep(i - 1); };
    document.getElementById("hips-next").onclick = next;
  }

  var timer = null;
  function choose(v) {
    var i = state.step;
    if (i === 0) state.term = v;
    else if (i === TOTAL - 1) state.readiness = v;
    else state.scores[i - 1] = v;
    app.querySelectorAll(".hips-option").forEach(function (b) {
      var on = parseInt(b.dataset.value, 10) === v;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.getElementById("hips-next").disabled = false;
    clearTimeout(timer);
    timer = setTimeout(next, 380);
  }
  function next() {
    clearTimeout(timer);
    var i = state.step;
    if (typeof i !== "number" || i < 0 || currentValue(i) === null) return;
    if (i < TOTAL - 1) showStep(i + 1); else showDetails();
  }

  function selectHtml(id, label, list) {
    return '<div class="hips-field"><label for="' + id + '">' + label + ' <span class="cxq-optional">(optional)</span></label>' +
      '<select id="' + id + '" class="cxq-select"><option value="">Choose one</option>' +
      list.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join("") + '</select></div>';
  }

  function showDetails() {
    state.step = "details";
    var D = C.details;
    render(
      '<div class="hips-question-wrap">' +
        '<span class="caption hips-caption">' + esc(D.eyebrow) + '</span>' +
        '<h2 data-autofocus tabindex="-1">' + esc(D.headline) + '</h2>' +
        '<p class="lead">' + esc(D.body) + '</p>' +
        '<form id="hips-form" class="hips-form" novalidate>' +
          '<div class="hips-field"><label for="cx-fname">First name</label><input type="text" id="cx-fname" autocomplete="given-name" required></div>' +
          '<div class="hips-field"><label for="cx-email">Email</label><input type="email" id="cx-email" autocomplete="email" required></div>' +
          '<div class="hips-field"><label for="cx-org">Organisation</label><input type="text" id="cx-org" autocomplete="organization"></div>' +
          '<div class="cxq-row">' + selectHtml("cx-sector", "Sector", D.sectors) + selectHtml("cx-size", "Team size", D.sizes) + '</div>' +
          '<input class="hips-hp" type="text" id="cx-website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<p class="hips-error" id="hips-err" role="alert" hidden></p>' +
          '<button class="btn btn-sage" type="submit">' + esc(D.button) + ' &rarr;</button>' +
          '<p class="cxq-smallprint">' + esc(D.smallPrint) + '</p>' +
        '</form>' +
        '<p class="hips-backrow"><button class="hips-link" id="hips-back">&larr; Back to the questions</button></p>' +
      '</div>'
    );
    document.getElementById("hips-back").onclick = function () { showStep(TOTAL - 1); };
    document.getElementById("hips-form").onsubmit = function (e) {
      e.preventDefault();
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var err = document.getElementById("hips-err");
      if (!v("cx-fname") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("cx-email"))) {
        err.textContent = "Please add your first name and a valid email.";
        err.hidden = false;
        return;
      }
      state.person = { first_name: v("cx-fname"), email: v("cx-email"), organisation: v("cx-org"), sector: v("cx-sector"), size: v("cx-size") };
      // remember who they are on this device, so the full audit doesn't ask again
      try { localStorage.setItem("sttc_profile", JSON.stringify({ name: state.person.first_name, email: state.person.email, org: state.person.organisation, term: state.term })); } catch (x) {}
      if (v("cx-website")) { showResults(false); return; }          // honeypot
      var btn = this.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "Building your results...";
      submit().then(function () { showResults(true); });
    };
  }

  /* ---------- results ---------- */
  function resultsCode() { return state.term + "-" + state.scores.join(""); }
  function resultsUrl() {
    return window.location.origin + window.location.pathname + "?r=" + resultsCode() +
      (state.person ? "&n=" + encodeURIComponent(state.person.first_name) : "");
  }

  function countSentence(n) {
    var parts = [];
    var stg = function (k) { return k === 1 ? "stage" : "stages"; };
    if (n.designed) parts.push('<strong>' + n.designed + '</strong> ' + (n.designed === 1 ? "is" : "are") + ' designed in');
    if (n.people)   parts.push('<strong>' + n.people + '</strong> ' + (n.people === 1 ? "runs" : "run") + ' on your people');
    if (n.notyet)   parts.push('<strong>' + n.notyet + '</strong> ' + (n.notyet === 1 ? "isn't" : "aren't") + ' designed yet');
    var last = parts.pop();
    return "Of your 7 " + stg(7) + ", " + (parts.length ? parts.join(", ") + " and " + last : last) + ".";
  }

  function showResults(withGoal) {
    state.step = "results";
    try { history.replaceState(null, "", "?r=" + resultsCode() + (state.person ? "&n=" + encodeURIComponent(state.person.first_name) : "")); } catch (e) {}

    var a = state.scores, R = C.results;
    var arch = archetype(a), A = C.archetypes[arch];
    var n = counts(a);
    var name = state.person && state.person.first_name;
    var steps = pickSteps(a);

    var journey = C.stages.map(function (st, i) {
      var s = STATES[a[i]];
      return '<li class="cxq-stage cxq-stage--' + s + '">' +
        '<span class="cxq-stage__num">' + (i + 1) + ' &middot; ' + esc(st.label) + '</span>' +
        '<span class="cxq-stage__name">' + esc(st.name) + '</span>' +
        '<span class="cxq-pill cxq-pill--' + s + '">' + esc(R.states[s].pill) + '</span>' +
      '</li>';
    }).join("");

    var stepCards = steps.map(function (si, k) {
      var st = C.stages[si], s = STATES[a[si]], copy = C.stageCopy[st.id][s];
      var label = k < 2 ? R.stepLabels[k] : (a[si] === 2 ? R.stepLabels[2] : "And then this");
      return '<article class="hips-suspect">' +
        '<span class="hips-suspect__num">' + esc(label) + '</span>' +
        '<h3>' + esc(st.name) + '</h3>' +
        '<p class="cxq-state cxq-state--' + s + '">' + esc(R.states[s].label) + '</p>' +
        '<p>' + esc(fill(copy.text)) + '</p>' +
        '<div class="hips-suspect__investigate"><span class="caption hips-suspect__label">Try this</span>' +
          '<p>' + esc(fill(copy.question)) + '</p></div>' +
      '</article>';
    }).join("");

    var layerRows = C.stages.map(function (st, i) {
      var L = C.layers[st.layer], s = STATES[a[i]], lname = L.name.replace("× ", "");
      return '<div class="cxq-lg__row" tabindex="0">' +
        '<span class="cxq-lg__name">' + esc(lname) + '</span>' +
        '<span class="cxq-lg__bar"><span class="cxq-lg__fill cxq-lg__fill--' + s + '" style="width:' + [18, 58, 100][a[i]] + '%"></span></span>' +
        '<span class="cxq-lg__tip"><strong>' + esc(lname) + '</strong> ' + esc(C.layerHover[st.layer]) + '</span>' +
      '</div>';
    }).join("");

    var goalBlock = withGoal
      ? '<div class="hips-formcard" id="cxq-goal"><h3>' + esc(fill(R.goal.headline)) + '</h3>' +
          '<p>' + esc(R.goal.body) + '</p>' +
          '<textarea id="cxq-goal-text" class="cxq-textarea" rows="4"></textarea>' +
          '<button class="btn btn-primary" id="cxq-goal-btn">' + esc(R.goal.button) + ' &rarr;</button></div>'
      : "";

    render(
      '<div class="hips-results">' +
        '<div class="hips-results__head">' +
          '<span class="caption">' + (name ? esc(name) + ', your' : 'Your') + ' experience profile</span>' +
          '<h1 data-autofocus tabindex="-1">' + esc(arch) + '</h1>' +
          '<p class="lead cxq-archhead">' + esc(fill(A.headline)) + '</p>' +
          '<p>' + esc(fill(A.description)) + '</p>' +
        '</div>' +

        '<div class="cxq-effort">' +
          '<p class="cxq-effort__count">' + countSentence(n) + '</p>' +
          (n.people ? '<p class="cxq-effort__line">' + esc(R.effortLine) + '</p>' : '') +
        '</div>' +

        '<h2 class="cxq-h2">Your journey, stage by stage</h2>' +
        '<ol class="cxq-journey">' + journey + '</ol>' +

        '<h2 class="cxq-h2">Your three next steps</h2>' +
        stepCards +

        '<h2 class="cxq-h2">' + esc(fill(R.layersHeading)) + '</h2>' +
        '<p class="cxq-lg__intro">' + esc(R.layersHint) + '</p>' +
        '<div class="cxq-lg">' + layerRows + '</div>' +

        goalBlock +

        '<div class="hips-cta">' +
          '<span class="caption hips-caption">' + esc(R.cta.eyebrow) + '</span>' +
          '<h2>' + esc(R.cta.headline) + '</h2>' +
          '<p>' + esc(fill(R.cta.body)) + '</p>' +
          '<div class="cxq-cta-buttons"><a class="btn btn-sage" href="' + esc(S.bookingUrl) + '">' + esc(R.cta.button) + ' &rarr;</a></div>' +
          '<p class="cxq-cta-note">' + esc(R.cta.second) + ' <a class="cxq-cta-full" href="' + esc(fullAuditLink()) + '">' + esc(R.cta.fullButton) + ' &rarr;</a></p>' +
          '<p class="cxq-cta-leave">' + esc(R.cta.leave) + '</p>' +
        '</div>' +
        '<p class="hips-backrow"><button class="hips-link hips-link--dark" id="cxq-restart">Retake the quiz</button></p>' +
      '</div>',
      "light"
    );

    document.getElementById("cxq-restart").onclick = function () {
      state.term = null; state.readiness = null; state.scores.fill(null); state.person = null;
      try { history.replaceState(null, "", window.location.pathname); } catch (e) {}
      showIntro();
    };
    if (withGoal) {
      document.getElementById("cxq-goal-btn").onclick = function () {
        var txt = document.getElementById("cxq-goal-text").value.trim();
        if (!txt) return;
        this.disabled = true;
        send({ "fields[email]": state.person.email, "fields[name]": state.person.first_name, "fields[cx_goal]": txt },
             { email: state.person.email, cx_goal: txt }).then(function () {
          document.getElementById("cxq-goal").innerHTML = "<h3>" + esc(R.goal.thanks) + "</h3>";
        });
      };
    }
  }

  function fullAuditLink() {
    var q = "?t=" + state.term + (state.person && state.person.first_name ? "&n=" + encodeURIComponent(state.person.first_name) : "");
    return S.fullAuditUrl + q;
  }

  /* ---------- sending ---------- */
  function send(mlFields, hookFields) {
    var jobs = [];
    if (S.mailerlite.accountId && S.mailerlite.formId) {
      var ml = new URLSearchParams();
      Object.keys(mlFields).forEach(function (k) { ml.append(k, mlFields[k]); });
      ml.append("ml-submit", "1");
      ml.append("anticsrf", "true");
      jobs.push(fetch("https://assets.mailerlite.com/jsonp/" + S.mailerlite.accountId + "/forms/" + S.mailerlite.formId + "/subscribe",
        { method: "POST", mode: "no-cors", body: ml }).catch(function () {}));
    }
    if (S.webhookUrl) {
      jobs.push(fetch(S.webhookUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(hookFields) }).catch(function () {}));
    }
    return Promise.race([Promise.all(jobs), new Promise(function (r) { setTimeout(r, 2500); })]);
  }

  function submit() {
    var a = state.scores, p = state.person;
    var steps = pickSteps(a);
    var answers = C.stages.map(function (st, i) { return st.name + ": " + C.results.states[STATES[a[i]]].label; }).join("; ");
    var data = {
      name: p.first_name,
      company: p.organisation,
      term: t().plural,
      cx_archetype: archetype(a),
      cx_gap_stage: C.stages[steps[0]].name,
      cx_strength_stage: C.stages[pickStrongest(a)].name,
      cx_people_count: String(counts(a).people),
      cx_answers: answers,
      cx_readiness: C.readiness.options[state.readiness].label,
      cx_sector: p.sector,
      cx_size: p.size,
      cx_results_url: resultsUrl()
    };
    var ml = { "fields[email]": p.email };
    Object.keys(data).forEach(function (k) { ml["fields[" + k + "]"] = data[k]; });
    var hook = Object.assign({ email: p.email, submitted_at: new Date().toISOString(),
      utm_source: params.get("utm_source") || "", utm_campaign: params.get("utm_campaign") || "" }, data);
    return send(ml, hook);
  }
  function pickStrongest(a) {
    var best = 0;
    for (var i = 1; i < a.length; i++) if (a[i] > a[best]) best = i;
    return best;
  }

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if (typeof state.step !== "number" || state.step < 0) return;
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    var count = state.step === 0 ? C.terms.length : (state.step === TOTAL - 1 ? C.readiness.options.length : S.scale.length);
    var v = -1;
    if (/^[1-9]$/.test(e.key)) v = parseInt(e.key, 10) - 1;
    else if (/^[a-h]$/i.test(e.key)) v = LETTERS.indexOf(e.key.toUpperCase());
    if (v >= 0 && v < count) { e.preventDefault(); choose(v); }
  });

  /* ---------- start: ?r=TERM-SCORES&n=Name reopens saved results ---------- */
  var m = /^(\d)-([012]{7})$/.exec(params.get("r") || "");
  if (m && C.terms[+m[1]]) {
    state.term = +m[1];
    state.scores = m[2].split("").map(Number);
    if (params.get("n")) state.person = { first_name: params.get("n") };
    showResults(false);
  } else {
    showIntro();
  }
})();
