(() => {
  const roles = ['Category Manager', 'Team Lead', 'Inside Sales & Operations'];
  const role = document.getElementById('role-text');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let i = 0;
    setInterval(() => { i = (i + 1) % roles.length; role.textContent = roles[i]; }, 3200);
  }
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('nav a')];
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.timeline article,.work-card,.achievement,.education,.contact-grid a').forEach(el => {
      el.classList.add('reveal'); reveal.observe(el);
    });
    const nav = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -55% 0px' });
    sections.forEach(section => nav.observe(section));
  }
})();

(() => {
  const buttons = [...document.querySelectorAll('.case-filters button')];
  const cards = [...document.querySelectorAll('.case-card')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    cards.forEach(card => { card.hidden = filter !== 'All' && card.dataset.category !== filter; });
  }));
})();
