// Light / Dark(CRT) 화면 모드. (저장값은 예전과 같은 "boring" / "crt"를 그대로 쓴다)
// <head>에서 동기 실행되어 첫 페인트 전에 data-mode를 붙인다(깜빡임 방지).
(function () {
  var KEY = "dust-mode";
  var root = document.documentElement;

  function read() {
    try {
      return localStorage.getItem(KEY) === "crt" ? "crt" : "boring";
    } catch (e) {
      return "boring";
    }
  }

  function apply(mode) {
    root.setAttribute("data-mode", mode);
    var radios = document.querySelectorAll('input[name="dust-mode"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].checked = radios[i].value === mode;
    }
  }

  apply(read());

  document.addEventListener("DOMContentLoaded", function () {
    apply(read());
    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t && t.name === "dust-mode") {
        try {
          localStorage.setItem(KEY, t.value);
        } catch (err) {}
        apply(t.value);
      }
    });
  });
})();
