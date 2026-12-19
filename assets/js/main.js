'use strict';

(() => {
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[char]);
  const normalize = (text) =>
    text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const padNumber = (number) => String(number).padStart(2, '0');

  function renderMarquee(container, artists) {
    const items = artists.map((name) => `<span>${escapeHtml(name)}</span>`).join('');
    container.innerHTML = items + items;
  }
  function groupIntoTiers(songs, perTier) {
    const tiers = [];
    songs.forEach((song, index) => {
      const tierIndex = Math.floor(index / perTier);
      tiers[tierIndex] ??= [];
      tiers[tierIndex].push({ ...song, number: index + 1 });
    });
    return tiers;
  }

  function renderTier(songs, tierNumber) {
    const rows = songs.map(({ number, title, artist }) => `
      <li>
        <i>${padNumber(number)}</i>
        <b>${escapeHtml(title)}</b>
        <span>${escapeHtml(artist)}</span>
      </li>`).join('');

    return `<article class="tier"><h3>Bloco ${tierNumber}</h3><ol>${rows}</ol></article>`;
  }

  const BONUS_CARD = `
    <article class="tier tier--bonus">
      <h3>+ Bônus</h3>
      <p>Músicas extras para quem chegar até o fim da carreira.</p>
    </article>`;

  function setupSetlist({ list, input, emptyMessage, tiers }) {
    const render = (query = '') => {
      let matches = 0;
      const html = tiers.map((songs, index) => {
        const visible = query
          ? songs.filter(({ title, artist }) => normalize(`${title} ${artist}`).includes(query))
          : songs;
        matches += visible.length;
        return visible.length ? renderTier(visible, index + 1) : '';
      }).join('');

      list.innerHTML = html + (query ? '' : BONUS_CARD);
      emptyMessage.hidden = matches > 0;
    };

    input.addEventListener('input', (event) => render(normalize(event.target.value)));
    render();
  }

  function renderTimeline(container, events) {
    container.innerHTML = events.map(({ when, title, text, current }) => `
      <li class="${current ? 'is-current' : ''}">
        <b>${escapeHtml(when)}</b>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(text)}</p>
      </li>`).join('');
  }

  renderMarquee(document.getElementById('marquee'), FEATURED_ARTISTS);
  setupSetlist({
    list: document.getElementById('setlist-tiers'),
    input: document.getElementById('setlist-search'),
    emptyMessage: document.getElementById('setlist-empty'),
    tiers: groupIntoTiers(SETLIST, SONGS_PER_TIER),
  });
  renderTimeline(document.getElementById('timeline'), TIMELINE);
})();
