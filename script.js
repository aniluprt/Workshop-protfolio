const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section[id]');
const animatedItems = document.querySelectorAll('.fade-in');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

function updateActiveLink() {
  const scrollPosition = window.scrollY + window.innerHeight / 3;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (!link) return;

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function handleScrollAnimation() {
  animatedItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    const offset = window.innerHeight * 0.85;

    if (itemTop < offset) {
      item.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', () => {
  updateActiveLink();
  handleScrollAnimation();
});

window.addEventListener('load', () => {
  updateActiveLink();
  handleScrollAnimation();
});
