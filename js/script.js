 // codigo de video
     const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);

      let player,
        isMuted = true;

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
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
          player.mute();
          isMuted = true;
          document.getElementById("muteBtn").textContent = "🔇";
          document.getElementById("muteBtn").style.opacity = "0.5";
          document.getElementById("muteBtn").style.pointerEvents = "none";
        }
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

      // Click en progreso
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

      // Drag en progreso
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

      // Botón mute
      document.getElementById("muteBtn").addEventListener("click", function () {
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) return;
        isMuted = !isMuted;
        if (isMuted) {
          player.mute();
          this.textContent = "🔇";
        } else {
          player.unMute();
          this.textContent = "🔊";
        }
      });

      // Botón restart
      document
        .getElementById("restartBtn")
        .addEventListener("click", function () {
          if (player && player.seekTo) {
            player.seekTo(0, true);
            document.getElementById("progressBar").style.width = "0%";
          }
        });

      // Pantalla completa
      function toggleFullscreen() {
        const banner = document.querySelector(".video-banner");
        if (!document.fullscreenElement) {
          banner.requestFullscreen?.() ||
            banner.webkitRequestFullscreen?.() ||
            banner.msRequestFullscreen?.();
        } else {
          document.exitFullscreen?.() ||
            document.webkitExitFullscreen?.() ||
            document.msExitFullscreen?.();
        }
      }

      // Hover → mostrar botón
      document
        .querySelector(".video-container")
        .addEventListener("mouseenter", () => {
          document.getElementById("fullscreenBtn").style.display = "flex";
        });
      document
        .querySelector(".video-container")
        .addEventListener("mouseleave", () => {
          document.getElementById("fullscreenBtn").style.display = "none";
        });

      // Doble clic → fullscreen
      document
        .getElementById("clickShield")
        .addEventListener("dblclick", toggleFullscreen);

      // Botón fullscreen
      document
        .getElementById("fullscreenBtn")
        .addEventListener("click", toggleFullscreen);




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
          window.open(ruta, '_blank'); // Abre en nueva pestaña
        } else {
          console.error('Archivo no encontrado para:', tipo, currentLang);
        }

        return false; // Evita que el enlace siga su comportamiento normal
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
      const track = document.querySelector(".carousel-track");
      const totalSlides = document.querySelectorAll(".modal1").length;
      let index = 0;

      function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
      }

      // Avance automático cada 3 segundos
      setInterval(() => {
        index = (index + 1) % totalSlides;
        updateCarousel();
      }, 9000);

      // Opcional: mantener los botones de navegación
      const prevBtn = document.querySelector(".prev");
      const nextBtn = document.querySelector(".next");

      prevBtn.addEventListener("click", () => {
        index = (index - 1 + totalSlides) % totalSlides;
        updateCarousel();
      });

      nextBtn.addEventListener("click", () => {
        index = (index + 1) % totalSlides;
        updateCarousel();
      });


      