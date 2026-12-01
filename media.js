(() => {
  const D = window.ELORA_MEDIA, $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = d => new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  const embed = (id, auto) => `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0${auto ? '&autoplay=1' : ''}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  const validId = id => id && !/YOUR_VIDEO_ID/.test(id);

  /* ---------- LIVE ---------- */
  function renderLive() {
    const L = D.live, box = $('#liveBox');
    if (L.videoId || L.channelId) {
      const src = L.videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(L.videoId)}?rel=0`
        : `https://www.youtube-nocookie.com/embed/live_stream?channel=${encodeURIComponent(L.channelId)}&rel=0`;
      box.innerHTML = `<div class="player"><iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>
        <div class="live-info"><span class="badge live">● LIVE</span><h3>${esc(L.title)}</h3><p>Watching on ELORA Media. If the stream is offline, check back at the scheduled time.</p></div>`;
      return;
    }
    box.innerHTML = `<div class="player offline"><div><i class="fa-solid fa-tower-broadcast"></i><h3>${esc(L.title)}</h3><div class="count" id="count"></div></div></div>
      <div class="live-info"><span class="badge">NEXT BROADCAST</span><h3>${fmt(L.startsAt)}</h3><p>Sign in to get the most out of our live events. The player appears here automatically when we go live.</p><a class="btn" href="auth.html?next=media.html">Sign in / Join</a></div>`;
    const tick = () => {
      const ms = new Date(L.startsAt) - Date.now(), el = $('#count'); if (!el) return;
      if (ms <= 0) { el.innerHTML = '<b>Starting soon…</b>'; return; }
      const s = Math.floor(ms / 1000), v = [[s / 86400 | 0, 'Days'], [s % 86400 / 3600 | 0, 'Hrs'], [s % 3600 / 60 | 0, 'Min'], [s % 60, 'Sec']];
      el.innerHTML = v.map(([n, l]) => `<div><b>${String(n).padStart(2, '0')}</b><small>${l}</small></div>`).join('');
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- LIBRARY ---------- */
  let filter = 'all', q = '';
  function renderGrid() {
    const list = D.items.map((it, i) => ({ ...it, i })).filter(it => (filter === 'all' || it.type === filter) && (it.title + it.desc).toLowerCase().includes(q));
    $('#grid').innerHTML = list.length ? list.map(it => `
      <article class="m-card" tabindex="0" data-i="${it.i}">
        <div class="thumb">${validId(it.youtube) ? `<img src="https://img.youtube.com/vi/${encodeURIComponent(it.youtube)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : ''}
          <span class="play"><i class="fa-solid fa-play"></i></span>
          <span class="badge ${it.type}">${it.type === 'doc' ? 'DOCUMENTARY' : 'REPLAY'}</span>
          ${it.members ? '<span class="lock"><i class="fa-solid fa-lock"></i> Members</span>' : ''}
          <span class="dur">${esc(it.duration)}</span></div>
        <div class="m-body"><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p><small>${fmt(it.date)}</small></div>
      </article>`).join('') : '<p class="empty">No videos found.</p>';
  }
  $('#chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; document.querySelectorAll('#chips button').forEach(x => x.classList.toggle('on', x === b)); renderGrid(); };
  $('#search').oninput = e => { q = e.target.value.toLowerCase().trim(); renderGrid(); };

  /* ---------- MODAL ---------- */
  const modal = $('#modal'), body = $('#modalBody');
  const close = () => { modal.hidden = true; body.innerHTML = ''; document.body.style.overflow = ''; };
  function open(it) {
    let html;
    if (it.members && !EloraAuth.current())
      html = `<div class="gate"><i class="fa-solid fa-lock"></i><h3>Members only</h3><p>Sign in or create a free account to watch “${esc(it.title)}”.</p><a class="btn" href="auth.html?next=media.html">Sign in</a> <a class="btn ghost" href="auth.html?next=media.html#signup">Create account</a></div>`;
    else if (!validId(it.youtube)) html = `<div class="gate"><i class="fa-solid fa-circle-info"></i><h3>Video not set yet</h3><p>Add a YouTube ID for this item in media-data.js.</p></div>`;
    else html = `<div class="player">${embed(it.youtube, true)}</div><div class="m-body"><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p></div>`;
    body.innerHTML = html; modal.hidden = false; document.body.style.overflow = 'hidden';
  }
  $('#grid').addEventListener('click', e => { const c = e.target.closest('.m-card'); if (c) open(D.items[c.dataset.i]); });
  $('#grid').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.click(); });
  $('#modalX').onclick = close; modal.onclick = e => { if (e.target === modal) close(); };
  addEventListener('keydown', e => e.key === 'Escape' && !modal.hidden && close());

  /* ---------- NEWS ---------- */
  $('#newsGrid').innerHTML = D.news.map(n => `
    <article class="news-card"><span class="tag">${esc(n.tag)}</span><h3>${esc(n.title)}</h3><p>${esc(n.desc)}</p>
    <div class="news-foot"><small>${fmt(n.date)}</small>${n.link ? `<a href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">Read more <i class="fa-solid fa-arrow-right"></i></a>` : ''}</div></article>`).join('');

  EloraAuth.menu(); renderLive(); renderGrid();
})();
