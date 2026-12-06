// Fotos bij de offerte: max. 10 fotos, max. 15 MB per foto en max. 150 MB samen.
// Foto's worden in de browser verkleind (max. 2560 px, JPEG) zodat er geen enorme bestanden worden verstuurd.
(function () {
  var MAX_AANTAL = 10, MAX_FOTO = 15 * 1024 * 1024, MAX_TOTAAL = 150 * 1024 * 1024, MAX_PX = 2560;
  var isFoto = function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name); };
  var mb = function (b) { return (b / 1048576).toFixed(1).replace('.', ',') + ' MB'; };

  function verklein(f) {
    if (!window.createImageBitmap || !/^image\/(jpeg|png|webp)$/.test(f.type)) return Promise.resolve(f);
    return createImageBitmap(f).then(function (bmp) {
      var s = Math.min(1, MAX_PX / Math.max(bmp.width, bmp.height));
      if (s === 1 && f.size < 2 * 1024 * 1024) return f;
      var c = document.createElement('canvas');
      c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      return new Promise(function (ok) {
        c.toBlob(function (b) {
          if (!b || b.size >= f.size) return ok(f);
          ok(new File([b], f.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg', lastModified: Date.now() }));
        }, 'image/jpeg', 0.85);
      });
    }).catch(function () { return f; });
  }

  document.querySelectorAll('.foto-veld').forEach(function (veld) {
    var input = veld.querySelector('input.foto-input');
    var lijst = veld.querySelector('.foto-lijst');
    var fout = {
      aantal: veld.querySelector('.foto-err-aantal'), groot: veld.querySelector('.foto-err-groot'),
      totaal: veld.querySelector('.foto-err-totaal'), type: veld.querySelector('.foto-err-type')
    };
    var weg = (veld.querySelector('.foto-verwijder-tekst') || {}).textContent || 'Verwijderen';
    var gekozen = [];
    var bezig = false;

    function toon(soort) { Object.keys(fout).forEach(function (k) { fout[k].hidden = k !== soort; }); }
    function zetBestanden() {
      try { var dt = new DataTransfer(); gekozen.forEach(function (f) { dt.items.add(f); }); input.files = dt.files; } catch (e) {}
    }
    function teken() {
      lijst.innerHTML = '';
      gekozen.forEach(function (f, i) {
        var li = document.createElement('li');
        var img = document.createElement('img'); img.alt = ''; img.className = 'foto-duim';
        if (/^image\/(jpeg|png|webp)$/.test(f.type)) { img.src = URL.createObjectURL(f); img.onload = function () { URL.revokeObjectURL(img.src); }; }
        var naam = document.createElement('span'); naam.className = 'foto-naam'; naam.textContent = f.name + ' (' + mb(f.size) + ')';
        var knop = document.createElement('button'); knop.type = 'button'; knop.className = 'foto-weg'; knop.setAttribute('aria-label', weg + ': ' + f.name); knop.textContent = '×';
        knop.addEventListener('click', function () { gekozen.splice(i, 1); toon(''); zetBestanden(); teken(); });
        li.append(img, naam, knop); lijst.appendChild(li);
      });
      veld.classList.toggle('foto-vol', gekozen.length >= MAX_AANTAL);
    }

    input.addEventListener('change', function () {
      if (bezig) return;
      var nieuw = Array.prototype.slice.call(input.files || []);
      toon('');
      var melding = '';
      nieuw = nieuw.filter(function (f) {
        if (!isFoto(f)) { melding = 'type'; return false; }
        if (f.size > MAX_FOTO) { melding = 'groot'; return false; }
        return true;
      });
      if (gekozen.length + nieuw.length > MAX_AANTAL) { nieuw = nieuw.slice(0, MAX_AANTAL - gekozen.length); melding = 'aantal'; }
      if (!nieuw.length) { zetBestanden(); toon(melding); return; }
      bezig = true; veld.classList.add('foto-bezig');
      Promise.all(nieuw.map(verklein)).then(function (klaar) {
        klaar.forEach(function (f) {
          var totaal = gekozen.reduce(function (s, g) { return s + g.size; }, 0);
          if (totaal + f.size > MAX_TOTAAL) { melding = 'totaal'; return; }
          gekozen.push(f);
        });
        bezig = false; veld.classList.remove('foto-bezig');
        zetBestanden(); teken(); toon(melding);
      });
    });
  });

  // Extra beveiliging bij het versturen: nooit meer dan de limieten, en spamrobots (verborgen veld ingevuld) tegenhouden
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches || !form.matches('form[data-qw]')) return;
    var hp = form.querySelector('input[name="website"]');
    if (hp && hp.value) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    var inp = form.querySelector('input.foto-input');
    if (!inp || !inp.files) return;
    var tot = 0; for (var i = 0; i < inp.files.length; i++) tot += inp.files[i].size;
    if (inp.files.length > MAX_AANTAL || tot > MAX_TOTAAL) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
})();
