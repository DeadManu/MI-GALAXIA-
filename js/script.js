// js/script.js
// Este script construye la galería vertical a partir de la lista de fotos
// definida en photos.js, genera estrellas animadas en el fondo y gestiona
// la reproducción de la música de fondo. Es independiente y puede
// ampliarse si se añaden más imágenes.

document.addEventListener('DOMContentLoaded', () => {
  // Referencias a elementos del DOM
  const slidesContainer = document.getElementById('slides');
  const musicButton = document.getElementById('music-button');
  const musicAudio = document.getElementById('bg-music');

  // Construir cada sección con su imagen correspondiente
  if (Array.isArray(window.photos)) {
    window.photos.forEach((src) => {
      const section = document.createElement('div');
      section.classList.add('section');
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      section.appendChild(img);
      slidesContainer.appendChild(section);
    });
  } else {
    console.warn('La lista de fotos no está disponible. Verifique photos.js.');
  }

  // Crear estrellas aleatorias para el fondo animado
  function createStars(count = 150) {
    const starContainer = document.getElementById('star-container');
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      const size = Math.random() * 2 + 1; // entre 1px y 3px
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      // Variar el tiempo de parpadeo para que sea más natural
      const duration = 1.5 + Math.random() * 3;
      star.style.animationDuration = `${duration}s`;
      starContainer.appendChild(star);
    }
  }
  createStars(150);

  // Controlar la música de fondo
  function toggleMusic() {
    if (musicAudio.paused) {
      musicAudio.play();
      musicButton.textContent = '❚❚ Pausar música';
    } else {
      musicAudio.pause();
      musicButton.textContent = '♪ Música triste';
    }
  }

  musicButton.addEventListener('click', toggleMusic);
});