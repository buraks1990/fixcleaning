// Verplichte velden in het offerteformulier: rood met kruis als ze leeg of onjuist zijn, groen met vinkje als ze goed zijn ingevuld.
// (Het adresveld heeft zijn eigen controle in adres-suggesties.js.)
(function () {
  var velden = document.querySelectorAll('form[data-qw] input[name="Naam"], form[data-qw] input[name="Organisatie"], form[data-qw] input[name="E-mail"]');
  function goed(inp) {
    var v = inp.value.trim();
    if (!v) return false;
    if (inp.type === 'email') return /^\S+@\S+\.\S{2,}$/.test(v);
    return true;
  }
  function werkBij(inp) {
    if (!inp.dataset.aangeraakt) return;
    var ok = goed(inp);
    // Optioneel veld (Organisatie bij particulieren): alleen groen als het is ingevuld, nooit rood
    var fout = !ok && inp.required;
    inp.classList.toggle('veld-ok', ok);
    inp.classList.toggle('veld-fout', fout);
  }
  velden.forEach(function (inp) {
    inp.addEventListener('blur', function () { inp.dataset.aangeraakt = '1'; werkBij(inp); });
    inp.addEventListener('input', function () { werkBij(inp); });
    // Klikt iemand op Volgende zonder in te vullen, dan markeert het formulier het veld: meteen kleuren
    new MutationObserver(function () { inp.dataset.aangeraakt = '1'; werkBij(inp); })
      .observe(inp, { attributes: true, attributeFilter: ['aria-invalid'] });
  });
})();
