// Función para manejar cookies
function setCookie(name, value, days = 365) {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name) {
  return document.cookie
    .split('; ')
    .find(row => row.startsWith(`${name}=`))
    ?.split('=')[1];
}

// Siempre usar el idioma del navegador para inicializar
const browserLanguage = navigator.language.startsWith('es') ? 'es' : 'en';

// Inicializar i18next
i18next
  .use(i18nextHttpBackend)
  .init({
    lng: browserLanguage,
    fallbackLng: 'en',
    backend: {
      loadPath: 'locales/{{lng}}/translation.json'
    }
  }, (err, t) => {
    updateContent();
    setCookie('preferred_language', browserLanguage); // Actualizar cookie siempre
  });

// Función para actualizar contenido traducido
function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = i18next.t(key);
    
    if (el.children.length > 0) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = translation;
      el.replaceChildren(...tempDiv.childNodes);
    } else {
      el.innerHTML = translation;
    }
  });
}

// Cambio de idioma manual
document.getElementById('languageSwitcher').addEventListener('change', function() {
  const newLang = this.value;
  i18next.changeLanguage(newLang, (err, t) => {
    if (!err) {
      setCookie('preferred_language', newLang);
      updateContent();

      document.querySelectorAll('#languageSwitcher option').forEach(option => {
        option.selected = option.value === newLang;
      });
    }
  });
});
