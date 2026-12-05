// Adressuggesties tijdens het typen in het offerteformulier (veld "Adres of plaats").
// Bron: PDOK Locatieserver, de gratis adressendienst van de Nederlandse overheid (geen account of sleutel nodig).
(() => {
  const API = 'https://api.pdok.nl/bzk/locatieserver/search/v3_1/suggest';

  document.querySelectorAll('input[name="Locatie"]').forEach(init);

  function init(inp) {
    const wrap = inp.parentElement;
    wrap.classList.add('adres-wrap');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('role', 'combobox');
    inp.setAttribute('aria-autocomplete', 'list');
    inp.setAttribute('aria-expanded', 'false');

    const list = document.createElement('ul');
    list.className = 'adres-lijst';
    list.id = (inp.id || 'locatie') + '-suggesties';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    inp.setAttribute('aria-controls', list.id);
    inp.insertAdjacentElement('afterend', list);

    let items = [];
    let actief = -1;
    let timer;
    let ctrl;
    let negeer = false;
    let gekozen = '';

    // Groen vinkje bij een geldig adres, rood kruis als het niet klopt
    const en = (document.documentElement.lang || '').startsWith('en');
    const icoon = document.createElement('span');
    icoon.className = 'adres-icoon';
    icoon.setAttribute('aria-hidden', 'true');
    inp.insertAdjacentElement('afterend', icoon);
    const melding = document.createElement('p');
    melding.className = 'adres-melding';
    melding.hidden = true;
    melding.textContent = en ? 'Please choose a full address from the list: street, house number, postcode and town.' : 'Kies een volledig adres uit de lijst: straat, huisnummer, postcode en plaats.';
    melding.id = (inp.id || 'locatie') + '-melding';
    icoon.insertAdjacentElement('afterend', melding);
    const norm = (s) => s.toLowerCase().replace(/[\s,]+/g, ' ').trim();
    const status = (s, toonMelding = true) => {
      inp.setCustomValidity(s === 'fout' ? melding.textContent : '');
      wrap.classList.toggle('adres-ok', s === 'ok');
      wrap.classList.toggle('adres-fout', s === 'fout');
      icoon.style.top = `${inp.offsetTop + inp.offsetHeight / 2}px`;
      melding.hidden = !(s === 'fout' && toonMelding);
      if (s === 'fout') { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', melding.id); }
      else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
    };
    const klopt = (waarde, docs) => {
      const v = norm(waarde);
      return docs.some((d) => {
        const n = d.weergavenaam || '';
        return norm(n) === v;
      });
    };
    const controleer = () => {
      const q = inp.value.trim();
      if (!q) { status(''); return; }
      if (q === gekozen) { status('ok'); return; }
      const params = new URLSearchParams({ q, rows: '10', fq: 'type:adres' });
      fetch(`${API}?${params}`)
        .then((r) => r.json())
        .then((j) => {
          if (inp.value.trim() !== q) return;
          status(klopt(q, (j.response && j.response.docs) || []) ? 'ok' : 'fout');
        })
        // Adressendienst onbereikbaar: accepteer alleen iets dat op een volledig adres lijkt (straat + nummer + postcode)
        .catch(() => status(/[a-z].*\d.*\b\d{4}\s?[a-z]{2}\b/i.test(q) ? 'ok' : 'fout'));
    };

    const sluit = () => {
      list.hidden = true;
      inp.setAttribute('aria-expanded', 'false');
      inp.removeAttribute('aria-activedescendant');
      actief = -1;
    };

    const toon = () => {
      list.innerHTML = '';
      items.forEach((tekst, i) => {
        const li = document.createElement('li');
        li.id = `${list.id}-${i}`;
        li.setAttribute('role', 'option');
        li.textContent = tekst;
        if (i === actief) {
          li.classList.add('actief');
          li.setAttribute('aria-selected', 'true');
          inp.setAttribute('aria-activedescendant', li.id);
        }
        li.addEventListener('mousedown', (e) => { e.preventDefault(); kies(i); });
        list.appendChild(li);
      });
      list.style.top = `${inp.offsetTop + inp.offsetHeight + 4}px`;
      list.hidden = items.length === 0;
      inp.setAttribute('aria-expanded', String(items.length > 0));
    };

    const kies = (i) => {
      inp.value = items[i];
      gekozen = items[i];
      status('ok');
      items = [];
      sluit();
      negeer = true;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const zoek = (q) => {
      if (ctrl) ctrl.abort();
      ctrl = new AbortController();
      const params = new URLSearchParams({ q, rows: '6', fq: 'type:adres' });
      fetch(`${API}?${params}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((j) => {
          items = ((j.response && j.response.docs) || []).map((d) => d.weergavenaam).filter(Boolean);
          actief = -1;
          if (document.activeElement === inp) toon();
        })
        .catch(() => {});
    };

    inp.addEventListener('input', () => {
      if (negeer) { negeer = false; return; }
      clearTimeout(timer);
      const v = inp.value.trim();
      status(!v ? '' : v === gekozen ? 'ok' : 'fout', false);
      const q = inp.value.trim();
      if (q.length < 3) { items = []; sluit(); return; }
      timer = setTimeout(() => zoek(q), 200);
    });

    inp.addEventListener('keydown', (e) => {
      if (list.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); actief = (actief + 1) % items.length; toon(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); actief = (actief - 1 + items.length) % items.length; toon(); }
      else if (e.key === 'Enter' && actief >= 0) { e.preventDefault(); e.stopPropagation(); kies(actief); }
      else if (e.key === 'Escape') { sluit(); }
    });

    inp.addEventListener('blur', () => setTimeout(() => { sluit(); controleer(); }, 120));
  }
})();
