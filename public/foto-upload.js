// Optionele foto bij de offerte: controleert type en grootte (max. 15 MB) direct bij het kiezen.
(function () {
  var MAX = 15 * 1024 * 1024;
  document.addEventListener('change', function (e) {
    var input = e.target;
    if (!input.matches || !input.matches('input.foto-input')) return;
    var veld = input.closest('.foto-veld');
    var groot = veld.querySelector('.foto-err-groot');
    var type = veld.querySelector('.foto-err-type');
    groot.hidden = true; type.hidden = true;
    var f = input.files && input.files[0];
    if (!f) return;
    var isFoto = /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name);
    if (!isFoto) { type.hidden = false; input.value = ''; return; }
    if (f.size > MAX) { groot.hidden = false; input.value = ''; }
  });
})();
