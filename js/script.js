 // codigo de video
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);

      let player;
      let isMuted = true;

      function onYouTubeIframeAPIReady() {
        player = new YT.Player("yt-video", {
          events: {
            onReady: onPlayerReady,
            onStateChange: onPlayerStateChange,
          },
        });
      }

      function onPlayerReady() {
        setInterval(updateProgressBar, 200);
      }

      function updateProgressBar() {
        if (player && player.getDuration) {
          const duration = player.getDuration();
          const currentTime = player.getCurrentTime();
          const percent = (currentTime / duration) * 100;
          document.getElementById("progressBar").style.width = percent + "%";
        }
      }

      function onPlayerStateChange(event) {
        if (event.data === YT.PlayerState.ENDED) {
          document.getElementById("progressBar").style.width = "0%";
        }
      }

      // Click para saltar a una parte del video
      const progressContainer = document.getElementById("progressContainer");
      progressContainer.addEventListener("click", function (e) {
        if (player && player.getDuration) {
          const rect = this.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const percent = clickX / rect.width;
          const newTime = player.getDuration() * percent;
          player.seekTo(newTime, true);
        }
      });

      // Arrastrar para buscar en el video
      let isDragging = false;
      progressContainer.addEventListener(
        "mousedown",
        () => (isDragging = true)
      );
      window.addEventListener("mouseup", () => (isDragging = false));
      window.addEventListener("mousemove", function (e) {
        if (isDragging && player && player.getDuration) {
          const rect = progressContainer.getBoundingClientRect();
          let moveX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
          const percent = moveX / rect.width;
          const newTime = player.getDuration() * percent;
          player.seekTo(newTime, true);
        }
      });

      // Botón de mute
      document.getElementById("muteBtn").addEventListener("click", function () {
        isMuted = !isMuted;
        if (isMuted) {
          player.mute();
          this.textContent = "🔇";
        } else {
          player.unMute();
          this.textContent = "🔊";
        }
      });
    



// Mostrar banner si no hay consentimiento
if (!document.cookie.includes('cookieConsent=true')) {
  document.getElementById('cookieConsent').style.display = 'block';
}

function acceptCookies() {
  document.cookie = "cookieConsent=true; max-age=31536000; path=/";
  document.getElementById('cookieConsent').style.display = 'none';
}

function declineCookies() {
  document.cookie = "cookieConsent=false; max-age=31536000; path=/";
  document.getElementById('cookieConsent').style.display = 'none';
  // Eliminar cookies existentes
  document.cookie = 'i18nextLng=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}
document.addEventListener("DOMContentLoaded", function () {
  if (!document.cookie.includes('cookieConsent=true')) {
    document.getElementById('cookieConsent').style.display = 'block';
  }
});



function redirectPDF(tipo) {
  const currentLang = i18next.language;

  const rutas = {
    flyer: {
      es: '../archivos/SIGLO_ESP_FLYERES.pdf',
      en: '../archivos/FLYERES_INGLES.pdf',
    },
    brochureV: {
      es: '../archivos/brochure/SIGLO_PRES_V_ESP.pdf',
      en: '../archivos/brochure/SIGLO_PRES_V_ING.pdf',
    },
    brochureH: {
      es: '../archivos/brochure/SIGLO_PRES_H_ESP.pdf',
      en: '../archivos/brochure/SIGLO_PRES_H_ING.pdf',
    },
  };

  const ruta = rutas[tipo]?.[currentLang] || rutas[tipo]?.es;

  if (ruta) {
    window.location.href = ruta;
  } else {
    console.error('Archivo no encontrado para:', tipo, currentLang);
  }
}
// <!-- menu hamburguesa -->
     
               function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
  
  // Cerrar todos los submenús al abrir/cerrar el menú principal
  document.querySelectorAll('.dropdown').forEach(drop => {
    drop.classList.remove('active');
  });
}

function toggleDropdown(event) {
  event.stopPropagation();
  const dropdown = event.target.closest(".dropdown");
  const isMobile = window.innerWidth <= 768;
  
  if(isMobile) {
    dropdown.classList.toggle("active");
    
    // Cerrar otros dropdowns
    document.querySelectorAll('.dropdown').forEach(other => {
      if(other !== dropdown) other.classList.remove('active');
    });
  }
}


// Cerrar menú al hacer click fuera
document.addEventListener('click', function(e) {
  if(!e.target.closest('.nav-links') && !e.target.closest('.hamburguesa')) {
    document.getElementById('navLinks').classList.remove('active');
    document.querySelectorAll('.dropdown').forEach(drop => {
      drop.classList.remove('active');
    });
  }
});

// <!-- Aqui esta las animaciones del carousel -->
  const carousel = document.getElementById('sigloCarousel');
  const items = carousel.querySelectorAll('.carousel-item');

  function animateCaptions() {
    items.forEach(item => {
      const caption = item.querySelector('.carousel-caption');
      caption.classList.remove('animated');
    });

    const activeItem = carousel.querySelector('.carousel-item.active .carousel-caption');
    if (activeItem) {
      setTimeout(() => activeItem.classList.add('animated'), 100); // leve retraso para transición
    }
  }

  carousel.addEventListener('slid.bs.carousel', animateCaptions);
  window.addEventListener('load', animateCaptions); // animación en carga inicial


 