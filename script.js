// ============================================================
// SoftZone19 — script.js
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
  // Navbar scroll shadow
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Mobile menu toggle
  const ham = document.getElementById('ham');
  const navMenu = document.getElementById('navMenu');
  if (ham && navMenu) {
    ham.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 90) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });

  // Scroll to top button
  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) {
    window.addEventListener('scroll', () => {
      scrollTop.classList.toggle('visible', window.scrollY > 400);
    });
    scrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Contact form -> WhatsApp
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const textInputs = form.querySelectorAll('input[type="text"]');
      const name = textInputs[0] ? textInputs[0].value : 'Customer';
      const phoneInput = form.querySelector('input[type="tel"]');
      const phone = phoneInput ? phoneInput.value : 'N/A';
      const select = form.querySelector('select');
      const service = select ? (select.value || 'General') : 'General';
      const model = textInputs[1] ? textInputs[1].value : 'N/A';
      const msgArea = form.querySelector('textarea');
      const msg = msgArea ? msgArea.value : '';

      const wa = `https://wa.me/923356909090?text=${encodeURIComponent(
        `Hello SoftZone19!\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDevice: ${model || 'N/A'}\nMessage: ${msg}`
      )}`;
      window.open(wa, '_blank');
    });
  }
});
