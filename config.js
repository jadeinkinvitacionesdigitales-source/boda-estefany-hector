/* Datos que se pueden cambiar sin tocar la página */
window.CONFIG = {
  whatsapp: "573148680365",          // recibe las confirmaciones
  drive: "",                         // carpeta de Drive para las fotos de los invitados (vacío = sección oculta)
  mapaRecepcion: "",                 // enlace de Google Maps de IPUC Nueva Candelaria (vacío = sin botón)
  musica: "musica/cancion.mp3",      // suena al abrir el sobre
  scriptUrl: "https://script.google.com/macros/s/AKfycbwLHaCQWGtm95kAugd3oYOIRd0rS_ptiTT5iF_KbuC5Dv0NeWsyiEhVvc1tTOxrQAnI/exec"                      // URL /exec de Apps Script (vacío = confirmaciones por WhatsApp)
};
/* Lo que usa el panel */
window.INVITACION = {
  nombre: "Estefany & Héctor",
  fechaTexto: "Jueves 25 de marzo de 2027",
  hora: "5:00 p. m.",
  scriptUrl: window.CONFIG.scriptUrl
};
