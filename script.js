(function() {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });
  
  // Mobile menu
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('show');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('show'));
  });
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
    }
  });
  
  // 3D Tilt effect (immersive)
  const tiltElements = document.querySelectorAll('.tilt-element');
  tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
    card.addEventListener('touchstart', () => {
      card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
    }, { passive: true });
  });
  
  // initial scroll check
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  // prevent default for Facebook link
  document.querySelector('a[href="#"]')?.addEventListener('click', (e) => e.preventDefault());
})();