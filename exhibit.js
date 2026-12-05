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
  const main = document.getElementById('home'), nav = document.getElementById('blinks');
  const labels = {work:'Work',about:'About',career:'Career',skills:'Skills',lab:'Engineering Lab',blog:'Journal',contact:'Contact'};
  const overflow = document.createElement('details');
  overflow.className = 'more-nav';
  overflow.innerHTML = '<summary>More</summary><div></div>';
  nav.replaceChildren();
  CMS.sections.forEach(section => {
    let el = document.getElementById(section.id);
    if (section.kind === 'collection' && /^collection-[\w-]+$/.test(section.id)) {
      el = document.createElement('section');
      el.id = section.id;
      el.className = 'collection shell';
      const links = (section.projects || []).map(id=>PRJ.find(p=>p.id===id)).filter(Boolean);
      el.innerHTML = '<div class="sec-head"><h2>'+esc(section.title)+'</h2></div><p class="collection-text">'+esc(section.description)+'</p><div class="collection-links">'+links.map(p=>'<a href="#/p/'+esc(p.id)+'">'+esc(p.nav||p.title)+' ↗</a>').join('')+'</div>';
      labels[section.id] = section.title;
    }
    if (el) { main.append(el); el.hidden = !section.visible; }
    if (!section.visible || !labels[section.id]) return;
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
  for (const heading of about.querySelectorAll('.blk > h3')) {
    const block = heading.parentElement;
    const list = block.querySelector(':scope > ul');
    if (!/award|certificat|credential/i.test(heading.textContent) || !list?.children.length) continue;
    about.after(block);
    block.classList.add('award-rail');
    list.tabIndex = 0;
    list.setAttribute('aria-label', heading.textContent);
    if (list.children.length === 1) continue;
    const controls = document.createElement('div');
    controls.className = 'award-controls';
    block.insertBefore(controls, list);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = reduce.matches;
    let timer;
    let visible = false;
    function move(direction) {
      const positions = Array.from(list.children, item => item.offsetLeft - list.firstElementChild.offsetLeft);
      const max = list.scrollWidth - list.clientWidth;
      const target = direction > 0
        ? (list.scrollLeft >= max - 3 ? 0 : positions.find(x => x > list.scrollLeft + 3) ?? max)
        : (list.scrollLeft <= 3 ? max : positions.reverse().find(x => x < list.scrollLeft - 3) ?? 0);
      list.scrollTo({left: target, behavior: reduce.matches ? 'auto' : 'smooth'});
    }
    function button(label, symbol, action) {
      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', label);
      el.textContent = symbol;
      el.onclick = action;
      controls.append(el);
      return el;
    }
    function refresh() {
      clearInterval(timer);
      controls.hidden = list.scrollWidth <= list.clientWidth + 2;
      play.textContent = paused ? 'Play' : 'Pause';
      play.setAttribute('aria-label', play.textContent + ' automatic scrolling');
      if (!paused && visible && !document.hidden && !controls.hidden && !block.matches(':hover, :focus-within')) {
        timer = setInterval(() => move(1), 4800);
      }
    }
    button('Previous card', '←', () => move(-1));
    const play = button('Pause automatic scrolling', 'Pause', () => { paused = !paused; refresh(); });
    button('Next card', '→', () => move(1));
    list.addEventListener('touchstart', () => { paused = true; refresh(); }, {passive:true});
    for (const event of ['mouseenter','mouseleave','focusin','focusout']) {
      block.addEventListener(event, () => requestAnimationFrame(refresh));
    }
    document.addEventListener('visibilitychange', refresh);
    reduce.addEventListener('change', () => { paused = reduce.matches; refresh(); });
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; refresh(); }).observe(list);
    new ResizeObserver(refresh).observe(list);
    refresh();
  }
}
