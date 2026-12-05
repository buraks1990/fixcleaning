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
      items = [];
      sluit();
      negeer = true;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const zoek = (q) => {
      if (ctrl) ctrl.abort();
      ctrl = new AbortController();
      const params = new URLSearchParams({ q, rows: '6', fq: 'type:(adres OR postcode OR weg OR woonplaats)' });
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

    inp.addEventListener('blur', () => setTimeout(sluit, 120));
  }
})();
