/* Draws the specials and theatre posts listed in updates.js */
(() => {
  'use strict';
  const data = window.TH_UPDATES || {};
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const day = d => new Date(d + 'T00:00:00').toLocaleDateString('en-ZA', {day:'numeric', month:'long', year:'numeric'});
  const today = new Date().toLocaleDateString('en-CA', {timeZone:'Africa/Johannesburg'});

  const card = item => {
    const box = el('article', '', 'post');
    if (item.image) {
      const img = el('img');
      img.src = item.image; img.alt = item.title || ''; img.loading = 'lazy';
      if (item.sensitive) {
        const cover = el('button', '', 'post-cover');
        cover.type = 'button';
        cover.append(img, el('span', 'Surgical photo. Tap to view'));
        img.alt = 'Hidden surgical photo';
        cover.addEventListener('click', () => {
          img.alt = item.title || '';
          cover.replaceWith(img);
        });
        box.append(cover);
      } else box.append(img);
    }
    box.append(el('h3', item.title));
    if (item.date) box.append(el('p', day(item.date), 'post-date'));
    if (item.text) box.append(el('p', item.text));
    return box;
  };

  const specials = (data.specials || []).filter(s => !s.until || s.until >= today);
  const specialsList = document.getElementById('specialsList');
  if (specialsList && specials.length) {
    specialsList.replaceChildren(...specials.map(s => {
      const box = card(s);
      if (s.price) box.append(el('p', s.price, 'post-price'));
      if (s.until) box.append(el('p', 'Valid until ' + day(s.until), 'post-date'));
      const ask = el('a', 'Ask on WhatsApp', 'text-link');
      ask.href = 'https://wa.me/27799354841?text=' + encodeURIComponent('Hello, I would like to ask about: ' + s.title);
      box.append(ask);
      return box;
    }));
  }

  const theatreList = document.getElementById('theatreList');
  if (theatreList && (data.theatre || []).length) {
    // Dated posts first, newest at the top
    const posts = [...data.theatre].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    theatreList.replaceChildren(...posts.map(card));
  }
})();
