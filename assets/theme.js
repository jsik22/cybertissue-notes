/* CyberTissue 화이트·다크 모드(2026-12-03 사용자). <head>에서 바로 읽혀 첫 그림 전에 모드를 정한다.
   고른 모드는 이 브라우저에만 남는다(localStorage). 고르기 전에는 기기 설정(prefers-color-scheme)을 따른다.
   공개 사이트 CSP는 script-src 'self' — 이 파일과 검색 스크립트 말고는 실행되지 않는다. */
(function () {
  var KEY = "ct-theme";
  var root = document.documentElement;
  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(mode) {
    root.setAttribute("data-theme", mode === "dark" ? "dark" : "light");
  }
  var s = saved();
  if (s === "dark" || s === "light") {
    apply(s);
  } else {
    apply(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  root.classList.add("js");   // 스크립트가 돌 때만 전환 버튼을 보인다
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".thm") : null;
    if (!b) { return; }
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (err) { /* 저장이 막혀도 이 페이지에서는 바뀐다 */ }
  });
})();
