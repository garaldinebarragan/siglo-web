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


function redirectPDF() {
    const currentLang = i18next.language; // usa el idioma actual de i18next
  
    if (currentLang === 'es') {
      window.location.href = '../archivos/SIGLO_ESP_FLYERES.pdf';
    } else if (currentLang === 'en') {
      window.location.href = '../archivos/FLYERES_INGLES.pdf';
    } else {
      window.location.href = '../archivos/SIGLO_ESP_FLYERES.pdf'; // idioma por defecto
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
