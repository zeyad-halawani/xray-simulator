/* Viewer, learn / quiz / exam / review, local progress. No fetch, no modules. */
(function () {
  const XR = window.XR;
  const KEY = "xraySim.v1";
  const EXAM_SEC = 80;
  const ROUND = 5;

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const s = raw ? JSON.parse(raw) : {};
      s.learn = s.learn || {};
      s.review = s.review || {};
      s.quizSeen = s.quizSeen || [];
      s.quizBest = s.quizBest || 0;
      s.examBest = s.examBest || 0;
      return s;
    } catch (e) { return {learn:{}, review:{}, quizSeen:[], quizBest:0, examBest:0}; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  let S = load();

  const app = document.getElementById("app");
  let ui = {mode:"home", filter:"all"};
  let timerId = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];
    });
  }
  function t(k, fb) { return XR.t(k, fb); }
  function caseById(id) { return XR.cases.filter(function (c) { return c.id === id; })[0]; }
  function creditFor(file) {
    const name = (file || "").split("/").pop();
    return XR.credits.filter(function (c) { return c.file === name; })[0];
  }
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("on"); }, 1600);
  }
  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = b[i]; b[i] = b[j]; b[j] = tmp;
    }
    return b;
  }
  function dueIds() {
    const now = Date.now();
    return Object.keys(S.review).filter(function (id) {
      return S.review[id] && S.review[id].due <= now && caseById(id);
    });
  }
  function regionCases(region) {
    return XR.cases.filter(function (c) { return !region || c.region === region; });
  }
  function learnDone(id) { return S.learn[id] && S.learn[id].done; }

  function schedule(id, perfect) {
    const prev = S.review[id] || {interval:0, lapses:0, due:0};
    if (!perfect) {
      S.review[id] = {interval:0, lapses:(prev.lapses || 0) + 1, due:Date.now()};
    } else if (prev.lapses || prev.interval) {
      const next = prev.interval >= 3 ? 7 : (prev.interval >= 1 ? 3 : 1);
      S.review[id] = {interval:next, lapses:prev.lapses || 0, due:Date.now() + next * 86400000};
    }
    save();
  }

  function setMode(mode) {
    clearInterval(timerId);
    ui = {mode:mode, filter: ui.filter || "all"};
    document.querySelectorAll(".tab").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-mode") === mode);
    });
    render();
  }

  function stepsFor(item, mode) {
    if (mode === "learn") return item.steps;
    return item.steps.filter(function (s) { return s.quiz; });
  }

  function openCase(item, mode, session) {
    clearInterval(timerId);
    ui.mode = "case";
    ui.item = item;
    ui.play = mode;
    ui.session = session || null;
    ui.steps = stepsFor(item, mode);
    ui.si = 0;
    ui.phase = "ask";
    ui.results = [];
    ui.left = EXAM_SEC;
    ui.viewer = null;
    ui.finished = false;
    document.querySelectorAll(".tab").forEach(function (b) { b.classList.remove("on"); });
    render();
    if (mode === "exam") startTimer();
  }

  function startTimer() {
    clearInterval(timerId);
    timerId = setInterval(function () {
      ui.left -= 1;
      const el = document.getElementById("clock");
      if (el) el.textContent = Math.max(0, ui.left) + " " + t("seconds", "s");
      if (ui.left <= 0) {
        clearInterval(timerId);
        while (ui.si < ui.steps.length) {
          if (!ui.results[ui.si]) ui.results[ui.si] = {ok:false, text:t("timeUp", "Time is up")};
          ui.si++;
        }
        ui.phase = "end";
        toast(t("timeUp", "Time is up"));
        finishCase();
        render();
      }
    }, 1000);
  }

  function currentStep() { return ui.steps[ui.si]; }

  function answerMcq(idx) {
    const step = currentStep();
    if (ui.phase !== "ask" || step.kind !== "mcq") return;
    const ok = idx === step.answer;
    ui.results[ui.si] = {ok:ok, text:step.options[step.answer]};
    ui.phase = "fb";
    paintStep();
  }

  function answerMark(hit, label) {
    const step = currentStep();
    if (ui.phase !== "ask" || step.kind !== "mark") return;
    ui.results[ui.si] = {ok:!!hit, text:label || ""};
    ui.phase = "fb";
    if (ui.viewer) ui.viewer.showTruth(step, hit);
    paintStep();
  }

  function nextStep() {
    if (ui.phase === "ask") return;
    if (ui.phase === "fb") {
      ui.si += 1;
      ui.phase = ui.si >= ui.steps.length ? "end" : "ask";
      if (ui.phase === "end") finishCase();
      render();
      return;
    }
  }

  function scoreOf(results) {
    let ok = 0;
    results.forEach(function (r) { if (r && r.ok) ok++; });
    return {ok:ok, n:results.length};
  }

  function finishCase() {
    if (ui.finished) return;
    ui.finished = true;
    clearInterval(timerId);
    const sc = scoreOf(ui.results);
    const perfect = sc.n > 0 && sc.ok === sc.n;
    schedule(ui.item.id, perfect);
    if (ui.play === "learn") {
      S.learn[ui.item.id] = {done:true, ok:sc.ok, n:sc.n, at:Date.now()};
      save();
    }
    if (ui.session) {
      ui.session.got += sc.ok;
      ui.session.outOf += sc.n;
      if (ui.session.kind === "quiz" || ui.session.kind === "exam") {
        if (S.quizSeen.indexOf(ui.item.id) < 0) S.quizSeen.push(ui.item.id);
      }
      save();
    }
  }

  function hitTest(nx, ny, step, item) {
    const ids = step.targetIds || [];
    const targets = (item.targets || []).filter(function (tg) { return ids.indexOf(tg.id) >= 0; });
    for (let i = 0; i < targets.length; i++) {
      const tg = targets[i];
      if (tg.points) {
        if (inPoly(nx, ny, tg.points)) return tg;
      } else {
        const dx = nx - tg.cx, dy = ny - tg.cy;
        if (Math.sqrt(dx * dx + dy * dy) <= tg.r + 0.02) return tg;
      }
    }
    return null;
  }
  function inPoly(x, y, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
      const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function mountViewer(item) {
    const frameHost = document.getElementById("frameSlot");
    const toolHost = document.getElementById("toolSlot");
    const cr = creditFor(item.credit);
    const host = {querySelector: function (s) { return frameHost.querySelector(s) || toolHost.querySelector(s); }};
    frameHost.innerHTML =
      '<div class="viewer" dir="ltr">' +
        '<div class="frame" id="frame"><div class="world" id="world">' +
          '<img id="film" alt="Radiograph" src="' + esc(item.image) + '">' +
          (item.compare ? '<img id="refimg" alt="Reference radiograph" src="' + esc(item.compare) + '" hidden>' : '') +
          '<svg id="ov" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>' +
        '</div><div class="refbanner" id="refbanner" hidden>' + esc(t("refBanner", "Reference film")) + '</div></div>' +
      '</div>';
    toolHost.innerHTML =
      '<div class="vtools">' +
          '<div class="sliders">' +
            '<label><span>' + esc(t("level", "Level")) + '</span><input id="lv" type="range" min="40" max="180" value="100"><output id="lvOut">100</output></label>' +
            '<label><span>' + esc(t("width", "Width")) + '</span><input id="wd" type="range" min="50" max="200" value="100"><output id="wdOut">100</output></label>' +
          '</div>' +
          '<div class="vrow">' +
            '<button type="button" class="ab ghost" id="zin">' + esc(t("zoomIn", "Zoom in")) + '</button>' +
            '<button type="button" class="ab ghost" id="zout">' + esc(t("zoomOut", "Zoom out")) + '</button>' +
            '<button type="button" class="ab ghost" id="zreset">' + esc(t("resetView", "Reset view")) + '</button>' +
            '<button type="button" class="ab ghost" id="inv" aria-pressed="false">' + esc(t("invert", "Invert")) + '</button>' +
            (item.compare ? '<button type="button" class="ab" id="cmp" aria-pressed="false">' + esc(t("compare", "Compare")) + '</button>' : '') +
            (item.region === "chest" ? '<button type="button" class="ab ghost" id="ctr" aria-pressed="false">' + esc(t("caliper", "CTR")) + '</button>' : '') +
            '<button type="button" class="ab ghost" id="guideBtn" aria-pressed="false">' + esc(t("guide", "Method")) + '</button>' +
          '</div>' +
          '<p class="muted" style="margin:.2rem 0 .1rem">' + esc(t("windowHint", "Level is brightness, width is contrast.")) + '</p>' +
          (item.compare ? '<p class="muted" style="margin:0">' + esc(t("hold", "Press and hold to compare")) + '. ' + esc(item.compareNote || "") + '</p>' : '') +
          '<p class="credline">' + (cr ? esc(cr.author) + ' · ' + esc(cr.licence) + ' · ' + esc(cr.commercial) : '') + '</p>' +
          '<p class="ctrbox" id="ctrOut" hidden></p>' +
        '</div>';

    const frame = host.querySelector("#frame");
    const world = host.querySelector("#world");
    const film = host.querySelector("#film");
    const ref = host.querySelector("#refimg");
    const svg = host.querySelector("#ov");
    const st = {z:1, x:0, y:0, inv:false, lv:100, wd:100, cmp:false, ctr:false, cpts:[], pointers:{}};

    function apply() {
      world.style.transform = "translate(" + st.x + "px," + st.y + "px) scale(" + st.z + ")";
      const b = (st.lv / 100).toFixed(2);
      const c = (st.wd / 100).toFixed(2);
      const f = "brightness(" + b + ") contrast(" + c + ")" + (st.inv ? " invert(1)" : "");
      film.style.filter = f;
      if (ref) ref.style.filter = f;
    }
    function clampZoom(z) { return Math.max(1, Math.min(6, z)); }
    function reset() { st.z = 1; st.x = 0; st.y = 0; apply(); }
    host.querySelector("#lv").addEventListener("input", function (e) {
      st.lv = +e.target.value; host.querySelector("#lvOut").textContent = st.lv; apply();
    });
    host.querySelector("#wd").addEventListener("input", function (e) {
      st.wd = +e.target.value; host.querySelector("#wdOut").textContent = st.wd; apply();
    });
    host.querySelector("#zin").onclick = function () { st.z = clampZoom(st.z * 1.25); apply(); };
    host.querySelector("#zout").onclick = function () { st.z = clampZoom(st.z / 1.25); if (st.z === 1) { st.x = 0; st.y = 0; } apply(); };
    host.querySelector("#zreset").onclick = reset;
    host.querySelector("#inv").onclick = function (e) {
      st.inv = !st.inv; e.currentTarget.classList.toggle("on", st.inv); e.currentTarget.setAttribute("aria-pressed", st.inv ? "true" : "false"); apply();
    };

    function setCompare(on) {
      if (!ref) return;
      st.cmp = on;
      film.hidden = on;
      ref.hidden = !on;
      host.querySelector("#refbanner").hidden = !on;
      const btn = host.querySelector("#cmp");
      if (btn) { btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on ? "true" : "false"); }
      svg.style.visibility = on ? "hidden" : "visible";
      fitFilm();
    }
    const cmp = host.querySelector("#cmp");
    if (cmp) {
      let holdTimer = 0;
      let held = false;
      cmp.addEventListener("pointerdown", function () {
        held = false;
        holdTimer = setTimeout(function () { held = true; setCompare(true); }, 280);
      });
      let suppress = false;
      cmp.addEventListener("pointerup", function () {
        clearTimeout(holdTimer);
        if (held) { suppress = true; held = false; setCompare(false); }
      });
      cmp.addEventListener("pointerleave", function () { clearTimeout(holdTimer); });
      cmp.addEventListener("click", function () {
        if (suppress) { suppress = false; return; }
        setCompare(!st.cmp);
      });
    }

    let lastTap = 0;
    let moved = false;
    let sx = 0, sy = 0, ox = 0, oy = 0;
    frame.addEventListener("pointerdown", function (e) {
      frame.setPointerCapture(e.pointerId);
      st.pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
      const ids = Object.keys(st.pointers);
      if (ids.length === 1) {
        moved = false; sx = e.clientX; sy = e.clientY; ox = st.x; oy = st.y;
      }
    });
    frame.addEventListener("pointermove", function (e) {
      if (!st.pointers[e.pointerId]) return;
      const prev = st.pointers[e.pointerId];
      st.pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
      const ids = Object.keys(st.pointers);
      if (ids.length === 2) {
        const a = st.pointers[ids[0]], b = st.pointers[ids[1]];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (!st.pinch) st.pinch = dist;
        const ratio = dist / (st.pinch || dist);
        st.z = clampZoom(st.z0 * ratio);
        apply();
        moved = true;
        return;
      }
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 8) {
        moved = true;
        if (st.z > 1) { st.x = ox + (e.clientX - sx); st.y = oy + (e.clientY - sy); apply(); }
      }
      prev.x = e.clientX;
    });
    function endPointer(e) {
      const idsBefore = Object.keys(st.pointers).length;
      delete st.pointers[e.pointerId];
      if (idsBefore === 2) { st.pinch = 0; st.z0 = st.z; }
      if (Object.keys(st.pointers).length > 0) return;
      if (!moved) {
        const now = Date.now();
        if (now - lastTap < 320) {
          if (st.z > 1.05) reset(); else { st.z = 2.4; apply(); }
          lastTap = 0;
          return;
        }
        lastTap = now;
        onTap(e);
      }
    }
    frame.addEventListener("pointerup", endPointer);
    frame.addEventListener("pointercancel", endPointer);
    frame.addEventListener("wheel", function (e) {
      e.preventDefault();
      st.z = clampZoom(st.z * (e.deltaY < 0 ? 1.1 : 0.9));
      if (st.z === 1) { st.x = 0; st.y = 0; }
      apply();
    }, {passive:false});
    st.z0 = 1;

    function normFromEvent(e) {
      const r = (film.hidden && ref ? ref : film).getBoundingClientRect();
      return {x:(e.clientX - r.left) / r.width, y:(e.clientY - r.top) / r.height};
    }
    function onTap(e) {
      if (st.cmp) return;
      const n = normFromEvent(e);
      if (n.x < 0 || n.y < 0 || n.x > 1 || n.y > 1) return;
      if (st.ctr) { addCtr(n); return; }
      const step = currentStep();
      if (!step || step.kind !== "mark" || ui.phase !== "ask") return;
      const hit = hitTest(n.x, n.y, step, item);
      drawUser(n.x, n.y, !!hit);
      answerMark(!!hit, hit ? hit.label : "");
    }
    function addCtr(n) {
      st.cpts.push(n);
      if (st.cpts.length > 4) st.cpts = [n];
      drawCtr();
    }
    function drawCtr() {
      svg.querySelectorAll("[data-ctr]").forEach(function (n) { n.remove(); });
      const box = host.querySelector("#ctrOut");
      st.cpts.forEach(function (p, i) {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("cx", p.x * 100); c.setAttribute("cy", p.y * 100); c.setAttribute("r", 1.4);
        c.setAttribute("fill", i < 2 ? "#FF8E7E" : "#8CDCC8");
        c.setAttribute("data-ctr", "1");
        svg.appendChild(c);
      });
      function hline(a, b, color) {
        const y = ((a.y + b.y) / 2) * 100;
        const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.setAttribute("x1", a.x * 100); ln.setAttribute("x2", b.x * 100);
        ln.setAttribute("y1", y); ln.setAttribute("y2", y);
        ln.setAttribute("stroke", color); ln.setAttribute("stroke-width", "0.7");
        ln.setAttribute("data-ctr", "1");
        svg.appendChild(ln);
        return Math.abs(a.x - b.x);
      }
      if (!box) return;
      if (st.cpts.length < 2) {
        box.hidden = false;
        box.textContent = t("ctrHint", "Tap the two heart borders, then the two chest-wall borders. Valid on an erect PA film only.");
        return;
      }
      const heart = hline(st.cpts[0], st.cpts[1], "#FF8E7E");
      let msg = "Heart " + heart.toFixed(2);
      if (st.cpts.length === 4) {
        const thorax = hline(st.cpts[2], st.cpts[3], "#8CDCC8");
        const ratio = thorax > 0.05 ? heart / thorax : 0;
        msg = "CTR " + ratio.toFixed(2) + " (heart/thorax). ";
        const teach = XR.teach && XR.teach[item.id];
        if (teach && teach.ctr) {
          msg += teach.ctr.pa ? "Erect PA, so a ratio near " + teach.ctr.ratio.toFixed(2) + " is the teaching estimate. " : "This film is not a reliable PA. ";
          msg += Math.abs(ratio - teach.ctr.ratio) <= 0.12 ? "Close to the teaching estimate." : "More than 0.12 away. Check you used the inner heart borders and the inner chest wall, on a PA film.";
        } else {
          msg += "Under 0.5 is the usual adult cut-off, and only on an erect PA. Do not quote it on an AP film.";
        }
      } else msg += ". Now tap the two inner chest walls.";
      box.hidden = false;
      box.textContent = msg;
    }
    function drawUser(x, y, ok) {
      const old = svg.querySelectorAll("[data-user]");
      old.forEach(function (n) { n.remove(); });
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", x * 100); c.setAttribute("cy", y * 100); c.setAttribute("r", 1.6);
      c.setAttribute("fill", ok ? "#8CDCC8" : "#FF8E7E");
      c.setAttribute("data-user", "1");
      svg.appendChild(c);
    }
    function showTruth(step, hit) {
      const ids = step.targetIds || [];
      (item.targets || []).forEach(function (tg) {
        if (ids.indexOf(tg.id) < 0) return;
        if (tg.points) {
          const p = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
          p.setAttribute("points", tg.points.map(function (pt) { return (pt[0] * 100) + "," + (pt[1] * 100); }).join(" "));
          p.setAttribute("fill", "rgba(140,220,200,.25)");
          p.setAttribute("stroke", "#8CDCC8");
          p.setAttribute("stroke-width", "0.8");
          svg.appendChild(p);
        } else {
          const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          c.setAttribute("cx", tg.cx * 100); c.setAttribute("cy", tg.cy * 100); c.setAttribute("r", tg.r * 100);
          c.setAttribute("fill", "rgba(140,220,200,.22)");
          c.setAttribute("stroke", "#8CDCC8");
          c.setAttribute("stroke-width", "0.7");
          svg.appendChild(c);
        }
      });
      if (!hit) toast(t("outside", "Outside the region"));
      else toast(t("inside", "Inside the region"));
    }
    host.querySelector("#guideBtn").onclick = function (e) {
      const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
      e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
      e.currentTarget.classList.toggle("on", on);
      const g = document.getElementById("guideRow");
      if (g) g.hidden = !on;
    };
    const ctrBtn = host.querySelector("#ctr");
    if (ctrBtn) ctrBtn.onclick = function (e) {
      st.ctr = !st.ctr;
      e.currentTarget.classList.toggle("on", st.ctr);
      e.currentTarget.setAttribute("aria-pressed", st.ctr ? "true" : "false");
      if (st.ctr) { st.cpts = []; drawCtr(); }
      else svg.querySelectorAll("[data-ctr]").forEach(function (n) { n.remove(); });
    };
    function fitFilm() {
      const img = (st.cmp && ref && !ref.hidden) ? ref : film;
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw || !nh) return;
      const maxW = frame.clientWidth || 360;
      const maxH = Math.max(180, Math.round(window.innerHeight * 0.30));
      const scale = Math.min(maxW / nw, maxH / nh, 1);
      const w = Math.round(nw * scale);
      const h = Math.round(nh * scale);
      film.style.width = w + "px";
      film.style.height = h + "px";
      if (ref) { ref.style.width = w + "px"; ref.style.height = h + "px"; }
    }
    film.addEventListener("load", fitFilm);
    if (film.complete) fitFilm();
    window.addEventListener("resize", fitFilm);
    ui.viewer = {showTruth:showTruth, reset:reset, fit:fitFilm};
    apply();
  }

  function guideHtml(item) {
    const ids = XR.mnemonics[item.region] || [];
    return '<div class="guide" id="guideRow" hidden>' + ids.map(function (id) {
      return '<button type="button" class="chip" data-phase="' + id + '">' + esc(XR.phaseLabel(id)) + '</button>';
    }).join("") + '</div>';
  }

  function paintStep() {
    const card = document.getElementById("stepCard");
    if (!card) return;
    const item = ui.item;
    if (ui.phase === "end") {
      const toastEl = document.getElementById("toast");
      if (toastEl) toastEl.classList.remove("on");
      card.innerHTML = endHtml(item); bindEnd(card); return;
    }
    const step = currentStep();
    const sc = scoreOf(ui.results);
    const head =
      '<div class="qhead"><span>' + esc(t("step", "Step")) + ' ' + (ui.si + 1) + ' ' + t("of", "of") + ' ' + ui.steps.length + '</span>' +
      '<span class="score">' + sc.ok + '/' + (ui.si) + '</span>' +
      (ui.play === "exam" ? '<span class="timer" id="clock">' + ui.left + ' ' + esc(t("seconds", "s")) + '</span>' : '') +
      '</div>' +
      '<div class="phase">' + esc(XR.phaseLabel(step.phase)) + '</div>';
    let body = "";
    if (ui.play === "learn" && step.teach) body += '<p class="teach clin">' + esc(step.teach) + '</p>';
    if (step.kind === "mcq") {
      body += '<p class="qq clin">' + esc(step.q) + '</p><div class="opts">';
      step.options.forEach(function (op, i) {
        let cls = "opt";
        if (ui.phase === "fb") {
          if (i === step.answer) cls += " right";
          else if (ui.results[ui.si] && !ui.results[ui.si].ok && i === ui._picked) cls += " wrong";
        }
        body += '<button type="button" class="' + cls + '" data-choice="' + i + '">' + esc(op) + '</button>';
      });
      body += '</div>';
    } else {
      body += '<p class="qq clin">' + esc(step.prompt) + '</p><p class="muted">' + esc(t("markHint", "Tap the finding on the film.")) + '</p>';
    }
    if (ui.phase === "fb") {
      const ok = ui.results[ui.si] && ui.results[ui.si].ok;
      body += '<div class="fb ' + (ok ? '' : 'bad') + '"><b>' + esc(ok ? t("correct", "Correct") : t("notQuite", "Not quite")) + '.</b> <span class="clin">' + esc(step.why) + '</span></div>';
      body += '<button type="button" class="ab big" id="btnNext">' + esc(ui.si + 1 >= ui.steps.length ? t("finish", "Result") : t("next", "Next")) + '</button>';
    }
    card.innerHTML = head + body;
    card.querySelectorAll("[data-choice]").forEach(function (b) {
      b.onclick = function () {
        if (ui.phase !== "ask") return;
        ui._picked = +b.getAttribute("data-choice");
        answerMcq(ui._picked);
      };
    });
    const nxt = card.querySelector("#btnNext");
    if (nxt) nxt.onclick = nextStep;
  }

  function endHtml(item) {
    const sc = scoreOf(ui.results);
    const rights = [], misses = [];
    ui.steps.forEach(function (s, i) {
      const label = s.kind === "mark" ? s.prompt : s.q;
      if (ui.results[i] && ui.results[i].ok) rights.push(label);
      else misses.push(label);
    });
    const ref = item.refer === "emergency" ? "bad" : (item.refer === "urgent" ? "warn" : "");
    const refName = item.refer === "emergency" ? t("emergency", "Emergency") : (item.refer === "urgent" ? t("urgent", "Same day") : t("clinic", "Clinic"));
    let more = "";
    if (ui.session) {
      const last = ui.session.ids[ui.session.i] === item.id && ui.session.i >= ui.session.ids.length - 1;
      more = last
        ? '<button type="button" class="ab big" id="btnRound">' + esc(t("roundEnd", "Round result")) + '</button>'
        : '<button type="button" class="ab big" id="btnRound">' + esc(t("nextCase", "Next case")) + '</button>';
    }
    return '<div id="result">' +
      '<div class="qhead"><span>' + esc(t("score", "Score")) + '</span><span class="score">' + sc.ok + ' ' + t("of", "of") + ' ' + sc.n + '</span></div>' +
      '<h2 class="clin">' + esc(item.dx) + '</h2>' +
      '<p class="muted">' + esc(t("fictional", "Fictional vignette. Real radiograph from another person.")) + '</p>' +
      '<h3>' + esc(t("rightList", "What you got right")) + '</h3><ul class="checks">' +
        (rights.length ? rights.map(function (x) { return '<li class="ok clin">' + esc(x) + '</li>'; }).join("") : '<li class="muted">—</li>') + '</ul>' +
      '<h3>' + esc(t("missList", "What you missed")) + '</h3><ul class="checks">' +
        (misses.length ? misses.map(function (x) { return '<li class="bad clin">' + esc(x) + '</li>'; }).join("") : '<li class="muted">—</li>') + '</ul>' +
      '<h3>' + esc(t("findings", "Key findings")) + '</h3><ul class="checks">' + item.findings.map(function (x) { return '<li class="clin">' + esc(x) + '</li>'; }).join("") + '</ul>' +
      '<div class="out"><b>' + esc(t("management", "Primary-care management")) + '</b><p class="clin">' + esc(item.management) + '</p></div>' +
      '<div class="out ' + ref + '"><b>' + esc(t("refer", "When to refer")) + ' · ' + esc(refName) + '</b><p class="clin">' + esc(item.referText) + '</p></div>' +
      '<div class="out warn"><b>' + esc(t("pearl", "Pearl")) + '</b><p class="clin">' + esc(item.pearl) + '</p></div>' +
      (function () {
        const teach = XR.teach && XR.teach[item.id];
        return teach ? '<div class="out"><b>' + esc(t("guideLine", "Guideline")) + '</b><p class="clin">' + esc(teach.guide) + '</p></div>' : '';
      })() +
      more +
      (ui.play === "clinic" && ui.clinicPhase === "read" ? '<button type="button" class="ab big" id="btnSafety">' + esc(t("safetyNet", "Safety-net")) + '</button>' : '') +
      '<div class="vrow" style="margin-top:.5rem"><button type="button" class="ab ghost" id="btnBackLib">' + esc(t("back", "Back")) + '</button>' +
      '<button type="button" class="ab ghost" id="showReg">' + esc(t("showRegions", "Show regions")) + '</button></div></div>';
  }
  function bindEnd(card) {
    const back = card.querySelector("#btnBackLib");
    if (back) back.onclick = function () { setMode(ui.play === "learn" ? "learn" : (ui.play === "clinic" ? "clinic" : ui.play)); };
    const saf = card.querySelector("#btnSafety");
    if (saf) saf.onclick = function () { ui.clinicPhase = "safety"; render(); };
    const reg = card.querySelector("#showReg");
    if (reg) reg.onclick = function () {
      ui.steps.forEach(function (s) { if (s.kind === "mark" && ui.viewer) ui.viewer.showTruth(s, true); });
    };
    const round = card.querySelector("#btnRound");
    if (round) round.onclick = function () {
      const sess = ui.session;
      if (sess.i >= sess.ids.length - 1) { showRound(sess); return; }
      sess.i += 1;
      openCase(caseById(sess.ids[sess.i]), sess.kind, sess);
    };
  }

  function presentHtml(item) {
    const teach = (XR.teach && XR.teach[item.id]) || null;
    if (!teach) return "";
    return '<details class="pres"><summary>' + esc(t("presentation", "Presentation")) + '</summary>' +
      '<div class="kv"><b>' + esc(t("vitals", "Vitals")) + '</b><span class="clin">' + esc(teach.who) + " · " + esc(teach.place) + ". " + esc(teach.vitals) + '</span></div>' +
      '<div class="kv"><b>' + esc(t("history", "History")) + '</b><span class="clin">' + esc(teach.hx) + '</span></div>' +
      '<div class="kv"><b>' + esc(t("exam", "Exam")) + '</b><span class="clin">' + esc(teach.exam) + '</span></div></details>';
  }

  function renderClinicGate(item) {
    const teach = XR.teach[item.id];
    const phase = ui.clinicPhase;
    let body = '<p class="muted">' + esc(teach.place) + '</p><h2 class="clin">' + esc(teach.who) + '</h2>' +
      '<div class="kv"><b>' + esc(t("vitals", "Vitals")) + '</b><span class="clin">' + esc(teach.vitals) + '</span></div>' +
      '<div class="kv"><b>' + esc(t("history", "History")) + '</b><span class="clin">' + esc(teach.hx) + '</span></div>' +
      '<div class="kv"><b>' + esc(t("exam", "Exam")) + '</b><span class="clin">' + esc(teach.exam) + '</span></div>';
    if (phase === "present") {
      body += '<button type="button" class="ab big" id="toRequest">' + esc(t("requestView", "Request the film")) + '</button>';
    } else if (phase === "request") {
      const r = teach.request;
      body += '<p class="qq clin">' + esc(r.q) + '</p><div class="opts">' + r.options.map(function (op, i) {
        return '<button type="button" class="opt" data-req="' + i + '">' + esc(op) + '</button>';
      }).join("") + '</div><div id="reqFb"></div>';
    } else if (phase === "safety") {
      const r = teach.safety;
      body += '<h2>' + esc(t("safetyNet", "Safety-net")) + '</h2><p class="qq clin">' + esc(r.q) + '</p><div class="opts">' + r.options.map(function (op, i) {
        return '<button type="button" class="opt" data-saf="' + i + '">' + esc(op) + '</button>';
      }).join("") + '</div><div id="safFb"></div>';
    } else if (phase === "report") {
      body += '<h2>' + esc(t("report", "Report")) + '</h2><p class="clin">' + esc(t("yourReport", "Write the report in your own words, then compare.")) + '</p>' +
        '<textarea class="report" id="rep" dir="ltr"></textarea>' +
        '<button type="button" class="ab big" id="repGo">' + esc(t("model", "Model report")) + '</button><div id="repOut"></div>';
    }
    app.innerHTML = '<section class="card" data-screen="clinic" data-case="' + esc(item.id) + '">' + body +
      '<button type="button" class="ab ghost" id="clinicBack" style="margin-top:.6rem">' + esc(t("back", "Back")) + '</button></section>';
    const back = document.getElementById("clinicBack");
    if (back) back.onclick = function () { setMode("clinic"); };
    const toR = document.getElementById("toRequest");
    if (toR) toR.onclick = function () { ui.clinicPhase = "request"; render(); };
    app.querySelectorAll("[data-req]").forEach(function (b) {
      b.onclick = function () {
        const r = teach.request;
        const i = +b.getAttribute("data-req");
        app.querySelectorAll("[data-req]").forEach(function (x) {
          const n = +x.getAttribute("data-req");
          x.classList.toggle("right", n === r.answer);
          x.classList.toggle("wrong", n === i && n !== r.answer);
        });
        document.getElementById("reqFb").innerHTML = '<div class="fb"><span class="clin">' + esc(r.why) + '</span></div><button type="button" class="ab big" id="openFilm">' + esc(t("openFilm", "Show the film")) + '</button>';
        document.getElementById("openFilm").onclick = function () {
          ui.clinicPhase = "read"; ui.si = 0; ui.phase = "ask"; ui.results = []; ui.finished = false; render();
        };
      };
    });
    app.querySelectorAll("[data-saf]").forEach(function (b) {
      b.onclick = function () {
        const r = teach.safety;
        const i = +b.getAttribute("data-saf");
        app.querySelectorAll("[data-saf]").forEach(function (x) {
          const n = +x.getAttribute("data-saf");
          x.classList.toggle("right", n === r.answer);
          x.classList.toggle("wrong", n === i && n !== r.answer);
        });
        document.getElementById("safFb").innerHTML = '<div class="fb"><span class="clin">' + esc(r.why) + '</span></div><button type="button" class="ab big" id="toReport">' + esc(t("report", "Report")) + '</button>';
        document.getElementById("toReport").onclick = function () { ui.clinicPhase = "report"; render(); };
      };
    });
    const rep = document.getElementById("repGo");
    if (rep) rep.onclick = function () {
      const text = (document.getElementById("rep").value || "").toLowerCase();
      const keys = teach.keys || [];
      const hit = keys.filter(function (k) { return text.indexOf(String(k).toLowerCase()) >= 0; });
      document.getElementById("repOut").innerHTML = '<p>' + hit.length + ' / ' + keys.length + ' ' + esc(t("of", "of")) + ' key phrases.</p>' +
        '<div class="out"><b>' + esc(t("model", "Model report")) + '</b><p class="clin">' + esc(teach.report) + '</p></div>' +
        '<div class="out"><b>' + esc(t("guideLine", "Guideline")) + '</b><p class="clin">' + esc(teach.guide) + '</p></div>';
    };
  }

  function renderCase() {
    const item = ui.item;
    if (ui.play === "clinic" && ui.clinicPhase !== "read") {
      renderClinicGate(item);
      return;
    }
    app.innerHTML =
      '<div class="case-layout" data-screen="case" data-case="' + esc(item.id) + '" data-play="' + esc(ui.play) + '">' +
        '<div class="viewer-col">' +
          '<div id="frameSlot"></div>' +
          '<p class="muted" style="margin:.45rem 0 .15rem">' + esc(t(item.region === "chest" ? "chest" : "msk", item.region)) + ' · ' + esc(ui.play) + '</p>' +
          '<p class="clin" style="font:600 1.15rem var(--h);margin:.1rem 0 .35rem">' + esc(ui.phase === "end" ? item.dx : item.hook) + '</p>' +
          presentHtml(item) +
          guideHtml(item) +
          '<div class="card" id="stepCard"></div>' +
        '</div>' +
        '<div id="toolSlot"></div>' +
      '</div>';
    mountViewer(item);
    paintStep();
    app.querySelectorAll("#guideRow button").forEach(function (b) {
      b.onclick = function () {
        if (ui.play !== "learn" || ui.phase === "end") return;
        const id = b.getAttribute("data-phase");
        const idx = ui.steps.findIndex(function (s) { return s.phase === id; });
        if (idx >= 0) { ui.si = idx; ui.phase = "ask"; paintStep(); }
      };
    });
  }

  function homeHtml() {
    const chest = regionCases("chest"), msk = regionCases("msk");
    const cd = chest.filter(function (c) { return learnDone(c.id); }).length;
    const md = msk.filter(function (c) { return learnDone(c.id); }).length;
    const due = dueIds().length;
    return '<section data-screen="home">' +
      '<div class="hero"><h1>' + esc(t("brand", "X-ray Reading Simulator")) + '</h1>' +
      '<p class="lead">' + esc(t("homeLead", "Primary-care X-ray practice. Open a case, or test yourself.")) + '</p></div>' +
      '<div class="grid2 homeacts">' +
        '<button type="button" class="big" id="goLearn">' + esc(t("learnCta", "Case library")) + '</button>' +
        '<button type="button" class="big ghost" id="goQuiz">' + esc(t("quizCta", "Quiz")) + '</button>' +
        '<button type="button" class="big ghost" id="goExam">' + esc(t("examCta", "80-second exam")) + '</button>' +
        '<button type="button" class="big warn" id="goReview">' + esc(t("reviewCta", "Review due")) + (due ? ' (' + due + ')' : '') + '</button>' +
        '<button type="button" class="big" id="goClinic">' + esc(t("clinicCta", "Clinic flow")) + '</button>' +
      '</div>' +
      '<div class="card" style="margin-top:.7rem"><h2>' + esc(t("progress", "Progress")) + '</h2>' +
        '<div>' + esc(t("chest", "Chest")) + ' ' + cd + '/' + chest.length + '</div><div class="pbar"><i style="width:' + (100 * cd / chest.length) + '%"></i></div>' +
        '<div>' + esc(t("msk", "Musculoskeletal")) + ' ' + md + '/' + msk.length + '</div><div class="pbar"><i style="width:' + (100 * md / msk.length) + '%"></i></div>' +
        '<div class="stats"><div class="stat"><b>' + (S.quizBest || 0) + '%</b><span>' + esc(t("tabQuiz", "Quiz")) + ' ' + esc(t("best", "best")) + '</span></div>' +
        '<div class="stat"><b>' + (S.examBest || 0) + '%</b><span>' + esc(t("tabExam", "Exam")) + ' ' + esc(t("best", "best")) + '</span></div></div></div></section>';
  }

  function libraryHtml() {
    const list = XR.cases.filter(function (c) { return ui.filter === "all" || c.region === ui.filter; });
    return '<section data-screen="learn"><h1>' + esc(t("tabLearn", "Learn")) + '</h1>' +
      '<div class="filters">' +
        chip("all", t("filterAll", "All")) + chip("chest", t("chest", "Chest")) + chip("msk", t("msk", "Musculoskeletal")) +
      '</div><div class="list" style="margin-top:.6rem">' +
      list.map(function (c) {
        const d = S.learn[c.id];
        const dot = d && d.done ? (d.ok === d.n ? "ok" : "bad") : "";
        return '<button type="button" class="casebtn" data-open="' + esc(c.id) + '"><div class="row"><span class="badge">' + esc(c.region === "chest" ? t("chest", "Chest") : t("msk", "MSK")) + '</span><i class="dot ' + dot + '"></i></div><span class="clin">' + esc(c.hook) + '</span></button>';
      }).join("") + '</div></section>';
  }
  function chip(id, label) {
    return '<button type="button" class="chip ' + (ui.filter === id ? "on" : "") + '" data-filter="' + id + '">' + esc(label) + '</button>';
  }

  function clinicLibrary() {
    return '<section data-screen="clinic"><h1>' + esc(t("tabClinic", "Clinic")) + '</h1>' +
      '<p>' + esc(t("clinicCta", "History, then the right film, then the read, the safety-net, and a report.")) + '</p><div class="list">' +
      XR.cases.map(function (c) {
        return '<button type="button" class="casebtn" data-clinic="' + esc(c.id) + '"><span class="badge">' + esc(c.region === "chest" ? t("chest", "Chest") : t("msk", "MSK")) + '</span><span class="clin">' + esc(c.hook) + '</span></button>';
      }).join("") + '</div></section>';
  }
  function openClinic(item) {
    clearInterval(timerId);
    ui.mode = "case";
    ui.play = "clinic";
    ui.clinicPhase = "present";
    ui.item = item;
    ui.steps = stepsFor(item, "learn");
    ui.si = 0;
    ui.phase = "ask";
    ui.results = [];
    ui.finished = false;
    ui.viewer = null;
    document.querySelectorAll(".tab").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-mode") === "clinic"); });
    render();
  }

  function roundIntro(kind) {
    const title = kind === "exam" ? t("examTitle", "Timed exam") : (kind === "review" ? t("reviewTitle", "Review") : t("quizTitle", "Quiz"));
    const lead = kind === "exam" ? t("examLead", "") : (kind === "review" ? t("reviewLead", "") : t("quizLead", ""));
    let extra = "";
    if (kind === "review" && !dueIds().length) {
      extra = '<p>' + esc(Object.keys(S.review).length ? t("noDue", "Nothing due today.") : t("reviewAll", "No misses saved yet.")) + '</p>';
    }
    return '<section class="card" data-screen="' + kind + '"><h1>' + esc(title) + '</h1><p>' + esc(lead) + '</p>' + extra +
      (kind === "review" && !dueIds().length ? '' : '<button type="button" class="ab big" id="startRound">' + esc(t("startRound", "Start round")) + '</button>') +
      '</section>';
  }

  function startRound(kind) {
    let ids;
    if (kind === "review") {
      ids = shuffle(dueIds());
      if (!ids.length) { toast(t("noDue", "Nothing due")); return; }
    } else {
      const unseen = XR.cases.map(function (c) { return c.id; }).filter(function (id) { return S.quizSeen.indexOf(id) < 0; });
      const pool = unseen.length >= ROUND ? unseen : XR.cases.map(function (c) { return c.id; });
      ids = shuffle(pool).slice(0, ROUND);
      if (unseen.length < ROUND) toast(t("seenNote", "This round repeats some cases."));
    }
    const sess = {kind:kind, ids:ids, i:0, got:0, outOf:0};
    openCase(caseById(ids[0]), kind === "review" ? "quiz" : kind, sess);
  }

  function showRound(sess) {
    clearInterval(timerId);
    const pct = sess.outOf ? Math.round(100 * sess.got / sess.outOf) : 0;
    if (sess.kind === "quiz") { S.quizBest = Math.max(S.quizBest || 0, pct); save(); }
    if (sess.kind === "exam") { S.examBest = Math.max(S.examBest || 0, pct); save(); }
    ui.mode = "round";
    ui.session = sess;
    app.innerHTML = '<section class="card" data-screen="round"><h1>' + esc(t("roundEnd", "Round result")) + '</h1>' +
      '<p class="score" style="font:600 2rem var(--h);color:var(--teal)">' + sess.got + ' / ' + sess.outOf + ' · ' + pct + '%</p>' +
      '<p class="muted">' + esc(t("best", "Best")) + ': ' + (sess.kind === "exam" ? S.examBest : S.quizBest) + '%</p>' +
      '<button type="button" class="ab big" id="again">' + esc(t("again", "Again")) + '</button></section>';
    document.getElementById("again").onclick = function () { startRound(sess.kind); };
  }

  function creditsHtml() {
    const rows = XR.credits.map(function (c) {
      return '<tr><td>' + esc(c.file) + '<br><span class="clin">' + esc(c.title) + '</span></td>' +
        '<td class="clin">' + esc(c.author) + '</td>' +
        '<td><a href="' + esc(c.source) + '">Commons</a><br>' + esc(c.licence) + '</td>' +
        '<td>' + esc(c.commercial) + '<br><span class="muted clin">' + esc(c.changes) + '</span></td></tr>';
    }).join("");
    const left = XR.omitted.map(function (o) {
      return '<li><b>' + esc(o.name) + '.</b> <span class="clin">' + esc(o.why) + '</span></li>';
    }).join("");
    return '<section class="card credits" data-screen="credits"><h2>' + esc(t("tabCredits", "Credits")) + '</h2>' +
      '<p class="clin">Every radiograph in this build is public domain, CC0, CC BY, or CC BY-SA. Non-commercial sources were left out. Adapted images stay under the source licence.</p>' +
      '<h3>' + esc(t("images", "Images")) + '</h3>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>' + esc(t("images", "Image")) + '</th><th>' + esc(t("author", "Author")) + '</th><th>' + esc(t("source", "Source")) + '</th><th>' + esc(t("commercial", "Commercial use")) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<h3>' + esc(t("fonts", "Fonts")) + '</h3>' +
      '<p class="clin">Lexend, DM Sans and Noto Sans Arabic. SIL Open Font License 1.1. Commercial use is allowed. See assets/fonts/OFL.txt and NOTICE.txt.</p>' +
      '<h3>' + esc(t("viewer", "Viewer")) + '</h3>' +
      '<p class="clin">No third-party viewer is bundled. Cornerstone3D and OHIF are MIT but need a build and do not run as a double-clicked file. DWV is GPL-3.0. Papaya and OpenSeadragon do not provide window-style controls plus tap scoring on a phone without a server. The pan, zoom, level, width and invert tools in this page are local code so the hit-test and the film stay in one coordinate system.</p>' +
      '<h3>' + esc(t("omitted", "Left out")) + '</h3><ul class="dl">' + left + '</ul></section>';
  }

  function render() {
    if (ui.mode === "home") app.innerHTML = homeHtml();
    else if (ui.mode === "learn") app.innerHTML = libraryHtml();
    else if (ui.mode === "quiz" || ui.mode === "exam" || ui.mode === "review") app.innerHTML = roundIntro(ui.mode);
    else if (ui.mode === "clinic") app.innerHTML = clinicLibrary();
    else if (ui.mode === "credits") app.innerHTML = creditsHtml();
    else if (ui.mode === "case") { renderCase(); wire(); return; }
    else if (ui.mode === "round") { /* already painted */ wire(); return; }
    wire();
  }

  function wire() {
    const gl = document.getElementById("goLearn");
    if (gl) gl.onclick = function () { setMode("learn"); };
    const gq = document.getElementById("goQuiz");
    if (gq) gq.onclick = function () { setMode("quiz"); };
    const ge = document.getElementById("goExam");
    if (ge) ge.onclick = function () { setMode("exam"); };
    const gr = document.getElementById("goReview");
    if (gr) gr.onclick = function () { setMode("review"); };
    const gc = document.getElementById("goClinic");
    if (gc) gc.onclick = function () { setMode("clinic"); };
    app.querySelectorAll("[data-filter]").forEach(function (b) {
      b.onclick = function () { ui.filter = b.getAttribute("data-filter"); render(); };
    });
    app.querySelectorAll("[data-open]").forEach(function (b) {
      b.onclick = function () { openCase(caseById(b.getAttribute("data-open")), "learn", null); };
    });
    app.querySelectorAll("[data-clinic]").forEach(function (b) {
      b.onclick = function () { openClinic(caseById(b.getAttribute("data-clinic"))); };
    });
    const sr = document.getElementById("startRound");
    if (sr) sr.onclick = function () { startRound(ui.mode); };
  }

  function glossFill() {
    const dl = document.getElementById("glossList");
    dl.innerHTML = XR.glossary.map(function (g) {
      return '<dt>' + esc(g.en) + ' · <span dir="rtl">' + esc(g.ar) + '</span></dt><dd class="clin">' + esc(g.def) + '</dd>';
    }).join("");
  }

  document.getElementById("tabs").addEventListener("click", function (e) {
    const b = e.target.closest("[data-mode]");
    if (!b) return;
    setMode(b.getAttribute("data-mode"));
  });
  document.getElementById("btnLang").onclick = function () {
    XR.applyLang(XR.LANG === "ar" ? "en" : "ar");
    render();
  };
  document.getElementById("splashLang").onclick = function () {
    XR.applyLang("ar");
    document.getElementById("splash").hidden = true;
    render();
  };
  document.getElementById("splashGo").onclick = function () {
    document.getElementById("splash").hidden = true;
    render();
  };
  document.getElementById("btnGloss").onclick = function () {
    glossFill();
    document.getElementById("glossary").hidden = false;
  };
  document.getElementById("glossary").addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close") || e.target.id === "glossary") document.getElementById("glossary").hidden = true;
  });

  const q = new URLSearchParams(location.search);
  if (q.get("lang") === "ar") XR.applyLang("ar");
  else {
    try { if (localStorage.getItem("xraySim.lang") === "ar") XR.applyLang("ar"); } catch (e) {}
  }
  if (q.has("nosplash")) document.getElementById("splash").hidden = true;
  glossFill();
  const deep = q.get("case");
  if (deep && caseById(deep)) openCase(caseById(deep), q.get("mode") === "quiz" ? "quiz" : "learn", null);
  else render();

  XR._debug = { ui: function () { return ui; }, S: function () { return S; } };
})();
