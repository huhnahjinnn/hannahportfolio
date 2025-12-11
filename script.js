const toggleBtn = document.getElementById('mode-toggle');
const body = document.body;
const gallery = document.getElementById('collage-gallery');

toggleBtn?.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  gallery?.classList.toggle('large');
  toggleBtn.textContent = body.classList.contains('light-mode') ? '⏾' : '🔆';
});


const aboutSection = document.querySelector('.about');
const aboutImages = document.querySelectorAll('.about-gallery img');
const aboutText = document.querySelector('.about-content');
const playBtn = document.querySelector('.play-btn');


if (aboutSection && aboutImages.length > 0 && aboutText) {

  const aboutObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {

      if (entry.isIntersecting) {
        animateAboutSection();
      }

    });
  }, { threshold: 0.2 });

  aboutObserver.observe(aboutSection);
}

function animateAboutSection() {
  [...aboutImages, aboutText, playBtn].forEach(el => {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = '';
  });

  aboutImages.forEach((img, i) => {
    setTimeout(() => {
      img.style.animation = 'fadeUp 0.8s ease forwards';
      img.style.opacity = '1';
    }, i * 150);
  });

  setTimeout(() => {
    aboutText.style.animation = 'fadeUp 1s ease forwards';
    aboutText.style.opacity = '1';
  }, 500);

  setTimeout(() => {
    playBtn.style.animation = 'fadeUp 1s ease forwards';
    playBtn.style.opacity = '1';
  }, 700);
}


const cards = document.querySelectorAll('.skill-card');

const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => cardObserver.observe(card));


