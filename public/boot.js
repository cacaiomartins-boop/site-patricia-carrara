// Decide, antes de a página aparecer, se haverá animação e abertura.
// As animações ficam sempre ligadas, mesmo com os efeitos do Windows/celular
// desligados. Para ver o site parado, abrir com ?motion=0 no fim do endereço.
(function () {
  var d = document.documentElement;
  if (/[?&]motion=0/.test(location.search)) return;
  d.classList.add("motion");
  // trava de segurança: se o JavaScript do site não carregar, o conteúdo aparece mesmo assim
  setTimeout(function () {
    if (!d.classList.contains("pronto")) d.classList.add("sem-motion");
  }, 5000);
  var visto = false;
  try { visto = !!sessionStorage.getItem("pc_intro"); } catch (e) {}
  // a abertura só aparece na página inicial
  if ((!visto && location.pathname === "/") || /[?&]intro=1/.test(location.search)) {
    d.classList.add("intro");
    // trava de segurança: se algo falhar, a abertura nunca fica presa
    setTimeout(function () { d.classList.remove("intro"); }, 7000);
  }
})();
