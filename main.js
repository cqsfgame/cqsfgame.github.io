(function () {
  var top = document.getElementById('toTop');
  if (top) {
    var onScroll = function () {
      if (window.scrollY > 480) { top.classList.add('show'); } else { top.classList.remove('show'); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
