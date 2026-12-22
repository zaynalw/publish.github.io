document.addEventListener('DOMContentLoaded', () => {

  // ========== Theme Toggle ==========
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light');
    themeToggle.classList.remove('fa-moon');
    themeToggle.classList.add('fa-sun');
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light');
    const isLight = body.classList.contains('light');

    if (isLight) {
      themeToggle.classList.remove('fa-moon');
      themeToggle.classList.add('fa-sun');
      localStorage.setItem('theme', 'light');
    } else {
      themeToggle.classList.remove('fa-sun');
      themeToggle.classList.add('fa-moon');
      localStorage.setItem('theme', 'dark');
    }
  });

  // ========== Mobile Menu ==========
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ========== Navbar scroll effect ==========
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ========== Active nav link on scroll ==========
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // ========== Card reveal animation ==========
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  cards.forEach(card => observer.observe(card));

  // Also show cards immediately if already in view on load
  setTimeout(() => {
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        setTimeout(() => card.classList.add('visible'), i * 150);
      }
    });
  }, 100);

  // ========== Like / Heart button ==========
  const likeBtn = document.getElementById('likeBtn');
  let liked = localStorage.getItem('liked') === 'true';

  if (liked) {
    likeBtn.classList.remove('fa-regular');
    likeBtn.classList.add('fa-solid', 'liked');
  }

  likeBtn.addEventListener('click', () => {
    liked = !liked;
    if (liked) {
      likeBtn.classList.remove('fa-regular');
      likeBtn.classList.add('fa-solid', 'liked');
    } else {
      likeBtn.classList.remove('fa-solid', 'liked');
      likeBtn.classList.add('fa-regular');
    }
    localStorage.setItem('liked', liked);
  });

  // ========== Subscribe form ==========
  const form = document.getElementById('subscribeForm');
  const message = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();

    if (email) {
      message.textContent = 'Thank you! You have been subscribed.';
      message.classList.add('show');
      form.reset();

      setTimeout(() => {
        message.classList.remove('show');
      }, 3500);
    }
  });

});
