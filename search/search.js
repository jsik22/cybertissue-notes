/* 서비스페이지 검색(4단계 2026-12-02, 단일 렌더러 2026-12-04). 공개 /search/와 내부 /search가 같이 쓴다.
   공개 search.json은 내보내기(tools/svc_export.py)가 가린 묶음과 게시 장부로만 만들고, 내부 /search.json은 관리 서버가 로그인 뒤 내준다.
   Case 링크 바탕은 #res의 data-case-base·data-case-end(내부 "/case/"·"")가 정한다.
   자료와 검색어는 textContent로만 그린다(HTML로 해석하지 않는다). 외부 라이브러리 없음. */
"use strict";

function norm(s) {
  return String(s === null || s === undefined ? "" : s).toLowerCase();
}

/* 검색어를 낱말(띄어쓰기)로 나눠 모두 들어 있으면 일치(대소문자 무시, 2026-12-02 — 내부 검색과 같은 원칙).
   Case는 이름·공개 발견 제목·노트(제목·본문)를 합친 글, 노트는 제목·본문, 발견은 제목, IoC는 값·유형에서 찾는다. */
function searchIndex(data, q, limit) {
  limit = limit || 50;
  var all = norm(q).split(/\s+/).filter(function (x) { return x; });
  /* total: 상한(limit) 밖까지 센 전체 건수(2026-12-04 마지막 검토 — 상한이 건수처럼 보였다) */
  var out = { cases: [], notes: [], findings: [], iocs: [], total: { cases: 0, notes: 0, findings: 0, iocs: 0 } };
  /* 발견 Tag(2026-12-03): 'tag:<id>'는 그 Tag가 붙은 발견만 고른다. 나머지 낱말은 발견 내용에서 찾고, Case는 걸린 발견의 Case */
  var tags = all.filter(function (t) { return t.indexOf("tag:") === 0; }).map(function (t) { return t.slice(4); })
    .filter(function (t) { return t; });
  var toks = all.filter(function (t) { return t.indexOf("tag:") !== 0; });
  if (!toks.length && !tags.length) {
    return out;
  }
  function has() {
    var all = Array.prototype.map.call(arguments, norm).join(" ");
    for (var i = 0; i < toks.length; i++) {
      if (all.indexOf(toks[i]) === -1) {
        return false;
      }
    }
    return true;
  }
  function pick(list, key, test) {
    (list || []).forEach(function (x) {
      if (test(x)) {
        out.total[key] += 1;
        if (out[key].length < limit) {
          out[key].push(x);
        }
      }
    });
  }
  if (tags.length) {
    var hit = {};
    pick(data.findings, "findings", function (f) {
      var ft = f.tags || [];
      var ok = tags.every(function (t) { return ft.indexOf(t) !== -1; }) && has(f.title);
      if (ok) { hit[f["case"]] = true; }
      return ok;
    });
    pick(data.cases, "cases", function (c) { return hit[c.id] === true; });
    return out;
  }
  var byCase = {};
  function add(c, v) {
    if (c) { (byCase[c] = byCase[c] || []).push(v); }
  }
  (data.notes || []).forEach(function (n) { add(n.case, n.title); add(n.case, n.text); });
  (data.findings || []).forEach(function (f) { add(f.case, f.title); });
  pick(data.cases, "cases", function (c) { return has.apply(null, [c.id, c.name].concat(byCase[c.id] || [])); });
  pick(data.notes, "notes", function (n) { return has(n.title, n.text); });
  pick(data.findings, "findings", function (f) { return has(f.title); });
  pick(data.iocs, "iocs", function (i) { return has(i.value, i.type); });
  return out;
}

/* 결과 줄: 전체 건수, 상한에 걸리면 보인 건수를 괄호로 */
function summaryText(r) {
  function part(label, key) {
    var n = r.total[key];
    var shown = r[key].length;
    return label + " " + n + (n > shown ? "(" + shown + "건 표시)" : "");
  }
  return "결과: " + [part("Case", "cases"), part("Note", "notes"), part("발견", "findings"), part("IoC", "iocs")].join(" · ");
}

function el(tag, text, attrs) {
  var e = document.createElement(tag);
  if (text !== null && text !== undefined) {
    e.textContent = String(text);
  }
  Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
  return e;
}

/* 발견 Tag 칩: 링크 없이 이름만(2026-12-03 사용자). 이름은 search.json의 tags(id → 화면 이름), title에 검색 문법 */
function tagChips(data, ids) {
  var box = el("span");
  (ids || []).forEach(function (id) {
    var label = (data.tags && data.tags[id]) || id;
    box.appendChild(el("span", label, { "class": "tg", title: "tag:" + id }));
  });
  return box;
}

var CASE_BASE = "../cases/";
var CASE_END = "/";

function linkBase(res) {
  if (res && res.getAttribute) {
    var b = res.getAttribute("data-case-base");
    var e = res.getAttribute("data-case-end");
    if (typeof b === "string") { CASE_BASE = b; }
    if (typeof e === "string") { CASE_END = e; }
  }
}

function caseHref(id) {
  return CASE_BASE + encodeURIComponent(id) + CASE_END;
}

function table(heads, rows) {
  var box = el("div", null, { "class": "tw" });
  var tb = el("table");
  var hr = el("tr");
  heads.forEach(function (h) { hr.appendChild(el("th", h)); });
  var th = el("thead");
  th.appendChild(hr);
  tb.appendChild(th);
  var body = el("tbody");
  rows.forEach(function (cells) {
    var tr = el("tr");
    cells.forEach(function (c) {
      var td = el("td");
      td.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  tb.appendChild(body);
  box.appendChild(tb);
  return box;
}

function section(root, title, heads, rows) {
  root.appendChild(el("h2", title));
  root.appendChild(rows.length ? table(heads, rows) : el("p", "없음", { "class": "mute" }));
}

function render(data, q) {
  var res = document.getElementById("res");
  var sum = document.getElementById("sum");
  linkBase(res);
  while (res.firstChild) {
    res.removeChild(res.firstChild);
  }
  if (!q.trim()) {
    sum.textContent = "Case·Note·발견·IoC에서 찾습니다.";
    return;
  }
  var r = searchIndex(data, q);
  sum.textContent = summaryText(r);
  section(res, "Case", ["Case", "이름"], r.cases.map(function (c) {
    return [el("a", c.id, { href: caseHref(c.id) }), c.name || "공개 자료에서는 볼 수 없습니다"];
  }));
  section(res, "Note", ["게시", "제목"], r.notes.map(function (n) {
    var url = String(n.url || "");
    return [String(n.published || "").slice(0, 10), url.indexOf("https://") === 0 ? el("a", n.title, { href: url }) : String(n.title)];
  }));
  section(res, "발견", ["심각도", "내용", "Tag", "Case"], r.findings.map(function (f) {
    return [String(f.severity), el("a", f.title, { href: caseHref(f["case"]) + "#f-" + encodeURIComponent(f.id) }),
      tagChips(data, f.tags), el("a", f["case"], { href: caseHref(f["case"]) })];
  }));
  section(res, "IoC", ["유형", "값", "Case"], r.iocs.map(function (i) {
    return [String(i.type), el("code", i.value), el("a", i["case"], { href: caseHref(i["case"]) })];
  }));
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var q = new URLSearchParams(window.location.search).get("q") || "";
    var input = document.getElementById("q");
    if (input) {
      input.value = q;
    }
    fetch("search.json")
      .then(function (r) { return r.json(); })
      .then(function (d) { render(d, q); })
      .catch(function () { document.getElementById("sum").textContent = "검색 자료를 읽지 못했습니다."; });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { searchIndex: searchIndex, caseHref: caseHref, linkBase: linkBase, summaryText: summaryText };
}
