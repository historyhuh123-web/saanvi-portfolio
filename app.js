(() => {
  const data = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const menuButton = $('.menu-toggle');
  const nav = $('#site-nav');
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation'); }));
  const projectGrid = $('#project-grid'), filters = $('#project-filters'), empty = $('#projects-empty');
  const categories = ['All', ...new Set(data.projects.map(project => project.category))];
  const renderProjects = (category = 'All') => {
    const selected = data.projects.filter(project => category === 'All' || project.category === category);
    projectGrid.innerHTML = selected.map((project, index) => `<button class="project-card" data-project="${esc(project.id || index)}" aria-label="View details for ${esc(project.title)}"><span class="project-art${project.image ? ' has-image' : ''}" aria-hidden="true">${project.image ? `<img class="project-image" src="${esc(project.image)}" alt="${esc(project.imageAlt || project.title)}" loading="lazy">` : `<span class="art-label">${esc(project.artLabel || project.category || 'Work')}</span>`}</span><span class="project-info"><span><span class="project-title">${esc(project.title)}</span><span class="project-meta">${esc(project.category)} · ${esc(project.status || 'Learning / Experimental')}</span></span><span class="project-arrow" aria-hidden="true">↗</span></span></button>`).join('');
    empty.hidden = selected.length > 0;
    projectGrid.hidden = selected.length === 0;
  };
  filters.innerHTML = categories.map(category => `<button class="filter-button" type="button" aria-pressed="${category === 'All'}">${esc(category)}</button>`).join('');
  filters.addEventListener('click', event => { const button = event.target.closest('.filter-button'); if (!button) return; filters.querySelectorAll('.filter-button').forEach(item => item.setAttribute('aria-pressed', String(item === button))); renderProjects(button.textContent); });
  renderProjects();
  const modal = $('#project-dialog');
  projectGrid.addEventListener('click', event => {
    const card = event.target.closest('[data-project]'); if (!card) return;
    const project = data.projects.find((item, index) => String(item.id || index) === card.dataset.project); if (!project) return;
    $('#dialog-content').innerHTML = `<div class="dialog-content"><span class="eyebrow">${esc(project.category)} · ${esc(project.status || 'Learning / Experimental')}</span><div class="dialog-art${project.image ? ' has-image' : ''}">${project.image ? `<img class="project-image" src="${esc(project.image)}" alt="${esc(project.imageAlt || project.title)}">` : `<span class="art-label">${esc(project.artLabel || project.category || 'Work')}</span>`}</div><h2 id="dialog-title">${esc(project.title)}</h2><p>${esc(project.description || '')}</p>${project.tools?.length ? `<p><strong>Tools / technologies:</strong> ${project.tools.map(esc).join(', ')}</p>` : ''}${project.date ? `<p>${esc(project.date)}</p>` : ''}</div>`;
    modal.showModal();
  });
  $('.dialog-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
  $('#interest-grid').innerHTML = data.interests.map((interest, index) => `<article class="interest-item reveal"><span class="interest-num">0${index + 1}</span><span class="interest-icon" aria-hidden="true">${esc(interest.icon || '✳')}</span><h3>${esc(interest.title)}</h3><p>${esc(interest.note || '')}</p></article>`).join('');
  const journeyList = $('#journey-list');
  journeyList.innerHTML = data.learning.map((item, index) => `<article class="journey-entry"><span class="journey-index">${item.date ? esc(item.date) : `0${index + 1} / NOW`}</span><div><h3>${esc(item.topic)}</h3><p>${esc(item.description || '')}${item.related ? ` · ${esc(item.related)}` : ''}</p></div><span class="status">${esc(item.status || 'Exploring')}</span></article>`).join('');
  $('#journey-empty').hidden = data.learning.length > 0;
  $('#education-content').innerHTML = data.education.length ? data.education.map(item => `<div class="detail-item"><strong>${esc(item.title)}</strong>${esc(item.place)}<br>${esc(item.note || '')}${item.years ? `<br>${esc(item.years)}` : ''}</div>`).join('') : '<p class="detail-empty">Education details coming soon.</p>';
  const renderList = (items, selector, emptyText) => {
    $(selector).innerHTML = items.length ? items.map(item => `<div class="detail-item">${item.image ? `<img class="certificate-preview" src="${esc(item.image)}" alt="${esc(item.imageAlt || item.name || item.title)}" loading="lazy">` : ''}<strong>${esc(item.name || item.title)}</strong>${esc(item.issuer || item.organisation || item.place || '')}${item.date ? `<br>${esc(item.date)}` : ''}${item.url ? `<br><a class="text-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">View details <span>↗</span></a>` : ''}</div>`).join('') : `<p class="detail-empty">${emptyText}</p>`;
  };
  renderList(data.certificates, '#certification-content', 'Verified certificates will appear here.');
  renderList(data.experience, '#experience-content', 'Confirmed experiences will appear here.');
  $('#social-links').innerHTML = data.identity.social.map(item => item.url ? `<a class="social-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(item.label)} — ${esc(item.handle)}</span><span aria-hidden="true">↗</span></a>` : `<div class="social-link"><span>${esc(item.label)} — ${esc(item.handle)}</span><span aria-hidden="true">↗</span></div>`).join('');
  $('#email-note').innerHTML = data.identity.email ? `Email: <a href="mailto:${esc(data.identity.email)}">${esc(data.identity.email)}</a>` : 'Email contact is not configured yet. Add an address in content.js to enable a direct email link.';
  $('#footer-year').textContent = new Date().getFullYear();
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -58% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
})();


