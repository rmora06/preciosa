document.addEventListener("DOMContentLoaded", () => {

    // --- Lógica de la Pantalla de Inicio y Audio ---
  const startBtn = document.getElementById('start-btn');
  const startScreen = document.getElementById('start-screen');
  const bgMusic = document.getElementById('bg-music');

  startBtn.addEventListener('click', () => {
    // 1. Reproducimos la canción
    bgMusic.play().catch(error => {
      console.log("El navegador bloqueó el audio: ", error);
    });

    // 2. Ocultamos la pantalla de inicio con un fade out
    startScreen.classList.add('hidden');
    
    // 3. Hacemos que la página vuelva al inicio por si hizo scroll por accidente
    window.scrollTo(0, 0);
  });
  
  // --- 1. Efecto Fade-In al hacer Scroll ---
  const items = document.querySelectorAll('.timeline-item');

  // IntersectionObserver es perfecto y muy fluido en iOS
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Cuando la tarjeta entra en la pantalla
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); 
        // Dejamos de observarla para que la animación solo ocurra una vez
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // Se activa cuando el 15% de la tarjeta es visible
    rootMargin: "0px 0px -50px 0px" // Ajuste para que no aparezca demasiado pronto
  });

  items.forEach(item => observer.observe(item));


  // --- 2. Efecto Sorpresa: Lluvia de Margaritas ---
  const images = document.querySelectorAll('.timeline-img');
  
  // Configuramos el confeti para usar el emoji de la margarita
  const scalar = 2; // Tamaño del emoji
  const margaritaShape = confetti.shapeFromText({ text: '🌼', scalar });

  images.forEach(img => {
    img.addEventListener('click', (e) => {
      // Obtenemos las coordenadas del toque para que el confeti salga desde la imagen
      const rect = img.getBoundingClientRect();
      const x = (rect.left + (rect.width / 2)) / window.innerWidth;
      const y = (rect.top + (rect.height / 2)) / window.innerHeight;

      // Disparamos el confeti
      confetti({
        shapes: [margaritaShape],
        scalar: scalar,
        particleCount: 30, // Cantidad de margaritas
        spread: 70, // Qué tan separadas salen
        origin: { x: x, y: y }, // Salen desde el centro de la imagen tocada
        ticks: 200, // Cuánto duran en pantalla
        gravity: 0.8
      });
    });
  });

});