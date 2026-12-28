
const slides = Array.from(document.querySelectorAll('.slide'));

const intro = document.getElementById('intro');
const outro = document.getElementById('outro');
const slidesContainer = document.getElementById('slidesContainer');
const navigation = document.getElementById('navigation');

const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

const dotsContainer = document.getElementById('dots');
const counter = document.getElementById('counter');
const progressBar = document.getElementById('progressBar');

let currentSlide = 0;
let particleInterval = null;
let touchStartX = 0;

// Crear puntos de navegación
slides.forEach((slide, index) => {
  const dot = document.createElement('button');

  dot.classList.add('dot');
  dot.setAttribute('aria-label', `Ir a la pantalla ${index + 1}`);

  dot.addEventListener('click', () => {
    showSlide(index);
  });

  dotsContainer.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll('.dot'));

// Iniciar recorrido
startButton.addEventListener('click', () => {
  intro.classList.add('hidden');
  slidesContainer.classList.add('active');
  navigation.classList.add('active');

  showSlide(0);
});

// Mostrar diapositiva
function showSlide(index) {
  if (index < 0 || index >= slides.length) return;

  currentSlide = index;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

  counter.textContent = String(currentSlide + 1).padStart(2, '0');

  const progress = ((currentSlide + 1) / slides.length) * 100;
  progressBar.style.width = `${progress}%`;

  prevButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;

  startParticles();
}

// Avanzar
nextButton.addEventListener('click', () => {
  if (currentSlide < slides.length - 1) {
    showSlide(currentSlide + 1);
  } else {
    finishPresentation();
  }
});

// Retroceder
prevButton.addEventListener('click', () => {
  showSlide(currentSlide - 1);
});

// Finalizar recorrido
function finishPresentation() {
  slidesContainer.classList.remove('active');
  navigation.classList.remove('active');
  outro.classList.add('active');

  clearInterval(particleInterval);
  progressBar.style.width = '100%';
}

// Volver a empezar
restartButton.addEventListener('click', () => {
  outro.classList.remove('active');
  slidesContainer.classList.add('active');
  navigation.classList.add('active');

  showSlide(0);
});

// Crear partículas
function createParticle() {
  const activeSlide = slides[currentSlide];

  if (!activeSlide || !activeSlide.classList.contains('active')) return;

  const particleSymbols = activeSlide.dataset.particles.split(' ');
  const particle = document.createElement('span');

  particle.classList.add('particle');

  particle.textContent =
    particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

  particle.style.left = `${Math.random() * 100}%`;
  particle.style.fontSize = `${12 + Math.random() * 14}px`;
  particle.style.animationDuration = `${5 + Math.random() * 5}s`;

  activeSlide.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 11000);
}

// Reiniciar partículas al cambiar de diapositiva
function startParticles() {
  clearInterval(particleInterval);

  const activeSlide = slides[currentSlide];

  if (!activeSlide) return;

  activeSlide.querySelectorAll('.particle').forEach(particle => {
    particle.remove();
  });

  createParticle();

  particleInterval = setInterval(() => {
    createParticle();
  }, 900);
}

// Navegación por teclado
document.addEventListener('keydown', (event) => {
  if (!intro.classList.contains('hidden')) return;
  if (outro.classList.contains('active')) return;

  if (event.key === 'ArrowRight' || event.key === ' ') {
    event.preventDefault();

    if (currentSlide < slides.length - 1) {
      showSlide(currentSlide + 1);
    } else {
      finishPresentation();
    }
  }

  if (event.key === 'ArrowLeft') {
    showSlide(currentSlide - 1);
  }
});

// Navegación táctil
slidesContainer.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

slidesContainer.addEventListener('touchend', (event) => {
  const touchEndX = event.changedTouches[0].screenX;
  const difference = touchStartX - touchEndX;

  if (Math.abs(difference) < 50) return;

  if (difference > 0) {
    if (currentSlide < slides.length - 1) {
      showSlide(currentSlide + 1);
    } else {
      finishPresentation();
    }
  } else {
    showSlide(currentSlide - 1);
  }
}, { passive: true });
