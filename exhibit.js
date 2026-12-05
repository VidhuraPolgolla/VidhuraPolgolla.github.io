// Home components consume published content so new work uses the same views.
function mountShowcase(selectedIds) {
  const stage = document.getElementById('heroPics');
  const projects = [...new Set(selectedIds)].map(id => PRJ.find(p => p.id === id)).filter(p => p?.hero?.src);
  stage.hidden = !projects.length;
  stage.parentElement.classList.toggle('text-only', !projects.length);
  if (!projects.length) return;
  stage.innerHTML = '<div class="exhibit-header"><span>Project spotlight</span><span class="exhibit-number"></span></div><div class="exhibit-images"></div><div class="exhibit-foot"><div class="exhibit-caption" aria-live="polite"></div><a class="exhibit-link" aria-label="Open featured project">↗</a></div>';
  const track = stage.querySelector('.exhibit-images');
  const caption = stage.querySelector('.exhibit-caption');
  const link = stage.querySelector('a');
  projects.forEach((project, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.setAttribute('aria-label', 'Feature ' + project.title);
    tile.innerHTML = '<img alt=""><span class="tile-number"></span>';
    tile.querySelector('img').src = project.hero.src;
    tile.querySelector('span').textContent = String(index + 1).padStart(2, '0');
    tile.onclick = () => select(index);
    track.append(tile);
  });
  function select(index) {
    const project = projects[index];
    Array.from(track.children).forEach((tile, i) => tile.setAttribute('aria-pressed', String(i === index)));
    stage.querySelector('.exhibit-number').textContent = String(index + 1).padStart(2,'0') + ' / ' + String(projects.length).padStart(2,'0');
    caption.replaceChildren();
    const category = document.createElement('small');
    category.textContent = project.tag || projectInfo(project).type;
    const title = document.createElement('a');
    title.href = link.href = '#/p/' + encodeURIComponent(project.id);
    title.textContent = project.nav || project.title;
    link.setAttribute('aria-label','Open ' + project.title);
    caption.append(category, title);
  }
  select(0);
}

function mountSections() {
  mountAwardRails();
  mountHeroBackground();
  const main = document.getElementById('home'), nav = document.getElementById('blinks');
  const labels = {work:'Work',about:'About',career:'Experience & education',awards:'Awards & certifications',skills:'Skills',lab:'Engineering Lab',blog:'Journal',contact:'Contact'};
  const overflow = document.createElement('details');
  overflow.className = 'more-nav';
  overflow.innerHTML = '<summary>More</summary><div></div>';
  nav.replaceChildren();
  const sections = CMS.sections.some(section => section.id === 'awards') ? CMS.sections
    : CMS.sections.flatMap(section => section.id === 'career'
      ? [section, {id: 'awards', visible: true}] : [section]);
  sections.forEach(section => {
    let el = document.getElementById(section.id);
    if (section.kind === 'collection' && /^collection-[\w-]+$/.test(section.id)) {
      el = document.createElement('section');
      el.id = section.id;
      el.className = 'collection shell';
      const links = (section.projects || []).map(id=>PRJ.find(p=>p.id===id)).filter(Boolean);
      el.innerHTML = '<div class="sec-head"><h2>'+esc(section.title)+'</h2></div><p class="collection-text">'+esc(section.description)+'</p><div class="collection-links">'+links.map(p=>'<a href="#/p/'+esc(p.id)+'">'+esc(p.nav||p.title)+' ↗</a>').join('')+'</div>';
      labels[section.id] = section.title;
    }
    const visible = section.visible && el?.dataset.empty !== 'true';
    if (el) { main.append(el); el.hidden = !visible; }
    if (!visible || !labels[section.id]) return;
    const a = document.createElement('a');
    a.className = 'blink';
    a.href = section.id === 'blog' ? '#/blog' : '#' + section.id;
    a.textContent = labels[section.id];
    (['work','about','lab','contact'].includes(section.id)?nav:overflow.lastChild).append(a);
  });
  if (overflow.lastChild.children.length) nav.append(overflow);
  nav.addEventListener('click', e=>{if (e.target.closest('a')) overflow.open=false;});
  document.addEventListener('click',e=>{if (!overflow.contains(e.target)) overflow.open=false;});
  document.addEventListener('keydown', e=>{if(e.key==='Escape' && overflow.open){overflow.open=false;overflow.firstChild.focus();}});
  document.querySelector('.hero-cta a[href="#work"]').hidden = !CMS.sections.some(s=>s.id==='work'&&s.visible);
}

function bindViewMode() {
  const grid = document.getElementById('grid');
  const controls = document.getElementById('viewMode');
  function choose(mode) {
    grid.classList.toggle('project-list', mode==='list');
    controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.value===mode)));
  }
  let initial='grid';
  try { initial=localStorage.getItem('portfolio-project-view') || initial; } catch {}
  choose(initial);
  controls.addEventListener('click', e=>{
    const button=e.target.closest('button');
    if(!button) return;
    choose(button.value);
    try { localStorage.setItem('portfolio-project-view',button.value); } catch {}
  });
}

function mountAwardRails() {
  const about = document.getElementById('aboutBody');
  let anchor = about;
  for (const block of about.querySelectorAll('.blk')) {
    const heading = block.querySelector('h3');
    const list = block.querySelector(':scope > ul');
    if (!block.hasAttribute('data-awards') || !list?.children.length) continue;
    anchor.after(block);
    anchor = block;
    block.classList.add('award-rail');
    if (list.children.length < 2) continue;
    list.tabIndex = 0;
    list.setAttribute('aria-label', heading?.textContent || 'Awards');
    const originals = Array.from(list.children);
    originals.forEach((card,i) => card.classList.toggle('award-pink', i % 2 === 1));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const control = document.createElement('button');
    control.className = 'award-toggle';
    control.type = 'button';
    block.insertBefore(control, list);
    let paused = reduce.matches, visible = false, touching = false;
    let period = 0, frame = 0, lastTime = 0, offset = 0;
    function layout() {
      list.querySelectorAll('[data-copy]').forEach(el => el.remove());
      const last = originals[originals.length - 1];
      period = last.offsetLeft - originals[0].offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(list).columnGap);
      if (!list.clientWidth || !period) return;
      const copies = Math.ceil(list.clientWidth / period) + 1;
      for (let i = 0; i < copies; i++) {
        for (const card of originals) {
          const copy = card.cloneNode(true);
          copy.dataset.copy = '';
          copy.setAttribute('aria-hidden', 'true');
          list.append(copy);
        }
      }
      list.scrollLeft = offset % period;
    }
    function tick(time) {
      if (lastTime) offset = (offset + Math.min(time - lastTime, 80) * .032) % period;
      list.scrollLeft = offset;
      lastTime = time;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      control.textContent = paused ? 'Play' : 'Pause';
      control.setAttribute('aria-label', control.textContent + ' award scrolling');
      if (visible && !paused && !touching && !document.hidden && period) {
        offset = list.scrollLeft % period;
        frame = requestAnimationFrame(tick);
      }
    }
    control.onclick = () => { paused = !paused; sync(); };
    list.addEventListener('pointerdown', () => { touching = true; sync(); });
    function release() { if (touching) { touching = false; sync(); } }
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    list.addEventListener('keydown', e => {
      if (['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) { paused = true; sync(); }
    });
    reduce.addEventListener('change', () => { paused = reduce.matches; sync(); });
    document.addEventListener('visibilitychange', sync);
    new ResizeObserver(() => { layout(); sync(); }).observe(list);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(list);
    layout(); sync();
  }
}

function mountHeroBackground() {
  const background = PROFILE.heroBackground;
  const hero = document.getElementById('hero');
  if (!background?.src || hero.hidden) return;
  const video = background.kind === 'video';
  if (!video && background.kind !== 'image') return;
  const media = document.createElement(video ? 'video' : 'img');
  media.className = 'hero-background';
  media.setAttribute('aria-hidden', 'true');
  if (!video) {
    media.alt = '';
    media.decoding = 'async';
    media.onerror = () => media.remove();
    media.src = background.src;
    hero.prepend(media);
    return;
  }
  media.muted = true;
  media.loop = true;
  media.playsInline = true;
  media.preload = 'none';
  hero.prepend(media);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  function sync() {
    if (!visible || reduced.matches || document.hidden) { media.pause(); return; }
    if (!media.hasAttribute('src')) {
      if (background.previewToken) {
        media.dataset.previewToken = background.src;
        return;
      }
      media.src = background.src;
    }
    media.play().catch(() => {});
  }
  media.addEventListener('loadeddata', () => { media.classList.add('ready'); sync(); });
  media.addEventListener('error', () => media.classList.remove('ready'));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(hero);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}
