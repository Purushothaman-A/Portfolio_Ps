(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  /* Mobile menu */
  const menuBtn = $('.menu-btn');
  const menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('#nav')) setMenu(false); });

  /* Sticky nav state, active section, back to top */
  const nav = $('#nav');
  const toTop = $('.to-top');
  const links = $$('#menu a');
  const sections = links.map(a => $(a.getAttribute('href')));
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    nav.classList.toggle('scrolled', scrollY > 8);
    toTop.classList.toggle('show', scrollY > 700);
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = i; });
    if (atEnd) current = sections.length - 1;
    links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Heading underline on first view */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
    }));
    $$('.section h2').forEach(h => io.observe(h));
  } else {
    $$('.section h2').forEach(h => h.classList.add('seen'));
  }

  /* Hero infrastructure map */
  const NODES = {
    firewall: ['Firewall and connectivity.', 'Fortinet firewall administration, network security and connectivity support.'],
    virtualization: ['Virtualization.', 'Proxmox virtual machines, KVM and AlmaLinux server deployment.'],
    servers: ['Servers and data.', 'Windows and Linux server administration, plus SQL Server databases.'],
    cctv: ['CCTV.', 'NVR administration, remote monitoring and camera troubleshooting.'],
    attendance: ['Biometric attendance.', 'eSSL K30 and K30 Pro devices, and a central attendance application in development.'],
    voice: ['Voice.', 'VoIP and Asterisk PBX administration.'],
    branches: ['Branches.', 'IT operations, troubleshooting and end-user support across approximately 40 branches.']
  };
  const info = $('#node-info');
  const select = key => {
    $$('.node').forEach(n => n.setAttribute('aria-pressed', String(n.dataset.node === key)));
    $$('.links path').forEach(p => p.classList.toggle('on', p.dataset.link === key));
    const title = document.createElement('strong');
    title.textContent = NODES[key][0];
    info.replaceChildren(title, ' ' + NODES[key][1]);
  };
  $$('.node').forEach(n => n.addEventListener('click', () => select(n.dataset.node)));
  select('firewall');

  /* Dialogs */
  const projectDialog = $('#project-dialog');
  const certDialog = $('#cert-dialog');
  [projectDialog, certDialog].forEach(d => {
    $('.close', d).addEventListener('click', () => d.close());
    d.addEventListener('click', e => {           // click on the backdrop closes
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
  });

  $$('.project').forEach(card => {
    $('.project-open', card).addEventListener('click', () => {
      $('#pd-cat').textContent = $('.cat', card).textContent;
      $('#pd-title').textContent = $('h3', card).textContent;
      const status = $('.status', card);
      $('#pd-status').className = status.className;
      $('#pd-status').textContent = status.textContent;
      $('#pd-desc').textContent = $('h3 + p', card).textContent;
      $('#pd-more').replaceChildren(...$('.project-more', card).cloneNode(true).childNodes);
      projectDialog.showModal();
      projectDialog.scrollTop = 0;
    });
  });

  $$('button.thumb').forEach(btn => btn.addEventListener('click', () => {
    const img = $('img', certDialog);
    img.src = btn.dataset.full;
    img.alt = btn.getAttribute('aria-label').replace(/^View /, '');
    certDialog.showModal();
  }));

  /* Contact form (Web3Forms) */
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('button[type="submit"]', form);
    const label = $('span', btn);
    btn.disabled = true;
    label.textContent = 'Sending…';
    statusEl.textContent = '';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      statusEl.textContent = 'Message sent. Thank you, I will reply by email.';
      form.reset();
    } catch {
      statusEl.textContent = 'The message was not sent. Please try again, or email purushothaman.arm@gmail.com directly.';
    } finally {
      btn.disabled = false;
      label.textContent = 'Send message';
    }
  });
})();
