document.addEventListener('DOMContentLoaded', () => {

  // Menu toggle
  const menuButton = document.getElementById('menu-button');
  const navLinks = document.getElementById('nav-links');

  function toggleMenu() {
    navLinks.classList.toggle('open');
    const isExpanded = navLinks.classList.contains('open');
    menuButton.setAttribute('aria-expanded', String(isExpanded));
    menuButton.innerHTML = isExpanded ? '✕' : '☰';
  }

  if (menuButton) {
    menuButton.addEventListener('click', toggleMenu);
  }

  // Close menu on click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) toggleMenu();
    });
  });

  // Scroll progress bar
  const progress = document.getElementById('scroll-progress');

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = winHeight > 0 ? (scrollTop / winHeight) * 100 : 0;
    if (progress) progress.style.width = percent + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Contact form validation
  const contactForm = document.getElementById('contact-form-id');
  const messageDiv = document.getElementById('form-message');

  if (contactForm && messageDiv) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();

      if (!name || !email) {
        messageDiv.textContent = 'Please fill out the required fields.';
        messageDiv.style.color = 'crimson';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        messageDiv.textContent = 'Please enter a valid email address.';
        messageDiv.style.color = 'crimson';
        return;
      }

      messageDiv.textContent = 'Thank you! Your message has been received.';
      messageDiv.style.color = 'green';
      contactForm.reset();
    });
  }

  // Footer year
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});
