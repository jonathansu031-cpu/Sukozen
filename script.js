/* ===== SUKOZEN — interactions ===== */

// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }));
  // Fermer avec Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
      burger.focus();
    }
  });
}

// Header : scroll effects
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  // Header shadow
  if (header) header.classList.toggle('scrolled', y > 20);
  // Scroll to top button
  if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 400);
  // Nav active state (scroll spy)
  updateActiveNav();
}, { passive: true });

// Scroll to top
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Nav active state par scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// Année du footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Formulaire de contact (EmailJS)
function sukozenSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById('formNote');

  // Vérifier si EmailJS est configuré
  if (typeof emailjs === 'undefined' || EMAILJS_CONFIG.publicKey === 'PUBLIC_KEY_ICI') {
    // Fallback : afficher juste un message si EmailJS n'est pas configuré
    note.hidden = false;
    form.reset();
    setTimeout(() => { note.hidden = true; }, 5000);
    return false;
  }

  // Envoyer via EmailJS
  const templateParams = {
    to_email: 'contact@sukozen.fr', // L'email où tu veux recevoir les messages
    from_name: form.querySelector('#name')?.value || form.querySelector('#fname')?.value || 'Client',
    from_email: form.querySelector('#email')?.value || form.querySelector('#femail')?.value,
    message: form.querySelector('#msg')?.value || form.querySelector('#fmsg')?.value || '',
    phone: form.querySelector('#fphone')?.value || '',
    city: form.querySelector('#fcity')?.value || ''
  };

  // Si c'est le formulaire franchise, personnaliser les infos
  if (form.querySelector('#fcity')) {
    templateParams.to_email = 'franchise@sukozen.fr';
  }

  emailjs.send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.contactTemplateID, templateParams)
    .then(() => {
      note.hidden = false;
      form.reset();
      setTimeout(() => { note.hidden = true; }, 5000);
    })
    .catch((error) => {
      console.error('Erreur EmailJS:', error);
      alert('Erreur lors de l\'envoi. Veuillez réessayer.');
    });

  return false;
}

// Apparition au scroll (fade-in)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Sélectionner tous les éléments à animer avec délai en cascade
document.querySelectorAll('.card, .product, .step, .feature, .kpi, .tl-item').forEach((el, i) => {
  el.classList.add('fade-in');
  // Délai en cascade par groupe
  const siblings = el.parentElement?.children;
  if (siblings) {
    const idx = Array.from(siblings).indexOf(el);
    if (idx < 4) el.style.transitionDelay = (idx * 0.08) + 's';
  }
  observer.observe(el);
});

// Newsletter (EmailJS)
function sukozenNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById('nlNote');
  const email = document.getElementById('nl-email').value;

  // Vérifier si EmailJS est configuré
  if (typeof emailjs === 'undefined' || EMAILJS_CONFIG.publicKey === 'PUBLIC_KEY_ICI') {
    // Fallback : afficher juste un message si EmailJS n'est pas configuré
    note.hidden = false;
    form.reset();
    setTimeout(() => { note.hidden = true; }, 4000);
    return false;
  }

  // Envoyer via EmailJS
  const templateParams = {
    to_email: 'contact@sukozen.fr',
    subscriber_email: email,
    message: 'Nouvel abonné à la newsletter'
  };

  emailjs.send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.newsletterTemplateID, templateParams)
    .then(() => {
      note.hidden = false;
      form.reset();
      setTimeout(() => { note.hidden = true; }, 4000);
    })
    .catch((error) => {
      console.error('Erreur EmailJS:', error);
      alert('Erreur lors de l\'inscription. Veuillez réessayer.');
    });

  return false;
}
