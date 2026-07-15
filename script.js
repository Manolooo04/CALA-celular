// Translations
const translations = {
  es: {
    'app-name': 'Cala Negocios',
    'profile-title': 'Mi Perfil',
    'language': 'ES',
    'select-store': 'Selecciona la tienda que quieres usar',
    'choose-option': 'Elige una opción',
    'scan-card': 'Escanear QR tarjeta',
    'scan-reward': 'Escanear QR recompensa',
    'qr': 'QR',
    'profile': 'Perfil',
    'email': 'Correo electrónico',
    'phone': 'Teléfono',
    'manual': 'Manual de Uso',
    'manual-title': '¿Cómo usar la app?',
    'logout': 'Cerrar sesión',
    'scan-instructions': 'Centra el código QR dentro del recuadro',
    'cancel': 'Cancelar',
    'select-location': 'Seleccionar Ubicación',
    'search-location': 'Buscar ubicación...',
    'qr-detected': 'QR detectado',
    'customer-name': 'Nombre del cliente',
    'save': 'Guardar datos',
    'close': 'Cerrar',
    'login': 'Iniciar sesión',
    'password': 'Contraseña',
    'or': 'o',
    'no-account': '¿No tienes cuenta? Regístrate',
    'register': 'Registrarse',
    'already-account': '¿Ya tienes cuenta? Inicia sesión',
    'select-language': 'Seleccionar idioma',
    'stamps': 'Cantidad de estampilla',
    'continue': 'Continuar',
  },
  it: {
    'app-name': 'Cala Negocios',
    'profile-title': 'Il Mio Profilo',
    'language': 'IT',
    'select-store': 'Seleziona il negozio che desideri utilizzare',
    'choose-option': 'Scegli un\'opzione',
    'scan-card': 'Scansiona QR carta',
    'scan-reward': 'Scansiona QR ricompensa',
    'qr': 'QR',
    'profile': 'Profilo',
    'email': 'Email',
    'phone': 'Telefono',
    'manual': 'Manuale d\'uso',
    'manual-title': 'Come usare l\'app?',
    'logout': 'Esci',
    'scan-instructions': 'Centra il codice QR all\'interno del riquadro',
    'cancel': 'Annulla',
    'select-location': 'Seleziona Ubicazione',
    'search-location': 'Cerca ubicazione...',
    'qr-detected': 'QR rilevato',
    'customer-name': 'Nome del cliente',
    'save': 'Salva dati',
    'close': 'Chiudi',
    'login': 'Accedi',
    'password': 'Password',
    'or': 'o',
    'no-account': 'Non hai un account? Registrati',
    'register': 'Registrati',
    'already-account': 'Hai già un account? Accedi',
    'select-language': 'Seleziona lingua',
    'stamps': 'Quantità di francobollo',
    'continue': 'Continua',
  },
  en: {
    'app-name': 'Cala Negocios',
    'profile-title': 'My Profile',
    'language': 'EN',
    'select-store': 'Select the store you want to use',
    'choose-option': 'Choose an option',
    'scan-card': 'Scan card QR',
    'scan-reward': 'Scan reward QR',
    'qr': 'QR',
    'profile': 'Profile',
    'email': 'Email',
    'phone': 'Phone',
    'manual': 'User Manual',
    'manual-title': 'How to use the app?',
    'logout': 'Log out',
    'scan-instructions': 'Center the QR code within the box',
    'cancel': 'Cancel',
    'select-location': 'Select Location',
    'search-location': 'Search location...',
    'qr-detected': 'QR detected',
    'customer-name': 'Customer name',
    'save': 'Save data',
    'close': 'Close',
    'login': 'Log in',
    'password': 'Password',
    'or': 'or',
    'no-account': 'Don\'t have an account? Sign up',
    'register': 'Sign up',
    'already-account': 'Already have an account? Log in',
    'select-language': 'Select language',
    'stamps': 'Number of stamps',
    'continue': 'Continue',
  },
};

// DOM Elements
const homeScreen = document.getElementById('homeScreen');
const profileScreen = document.getElementById('profileScreen');
const scannerScreen = document.getElementById('scannerScreen');
const resultModal = document.getElementById('resultModal');
const locationModal = document.getElementById('locationModal');
const authModal = document.getElementById('authModal');
const languageModal = document.getElementById('languageModal');
const stampModal = document.getElementById('stampModal');
const manualModal = document.getElementById('manualModal');

const scanCardBtn = document.getElementById('scanCardBtn');
const scanRewardBtn = document.getElementById('scanRewardBtn');
const languageBtn = document.getElementById('languageBtn');
const qrTab = document.getElementById('qrTab');
const profileTab = document.getElementById('profileTab');
const qrTab2 = document.getElementById('qrTab2');
const profileTab2 = document.getElementById('profileTab2');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const closeScannerBtn = document.getElementById('closeScannerBtn');
const cancelScanBtn = document.getElementById('cancelScanBtn');
const scannerModeLabel = document.getElementById('scannerModeLabel');
const resultText = document.getElementById('resultText');
const customerForm = document.getElementById('customerForm');
const customerName = document.getElementById('customerName');
const customerEmail = document.getElementById('customerEmail');
const customerPhone = document.getElementById('customerPhone');

const video = document.getElementById('video');
const canvas = document.createElement('canvas');
const context = canvas.getContext('2d');

const closeResultBtn = document.getElementById('closeResultBtn');
const locationCard = document.getElementById('locationCard');
const closeLocationModalBtn = document.getElementById('closeLocationModalBtn');
const locationsList = document.getElementById('locationsList');
const logoutBtn = document.getElementById('logoutBtn');
const closeAuthModalBtn = document.getElementById('closeAuthModalBtn');
const authForm = document.getElementById('authForm');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authTitle = document.getElementById('authTitle');
const switchAuthModeBtn = document.getElementById('switchAuthModeBtn');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const closeLanguageModalBtn = document.getElementById('closeLanguageModalBtn');

const stampQuantity = document.getElementById('stampQuantity');
const continueStampBtn = document.getElementById('continueStampBtn');
const cancelStampBtn = document.getElementById('cancelStampBtn');
const manualBtn = document.getElementById('manualBtn');
const closeManualModalBtn = document.getElementById('closeManualModalBtn');

let scannerStream = null;
let scanning = false;
let activeScanType = 'tarjeta';
let lastDetectedCode = '';
let currentLanguage = localStorage.getItem('language') || 'es';
let isLoginMode = true;
let selectedLocation = 'OAKBERRY Barranco';

// Helper functions
function showElement(element) {
  element.classList.remove('hidden');
}

function hideElement(element) {
  element.classList.add('hidden');
}

function t(key) {
  return translations[currentLanguage][key] || translations['es'][key];
}

function updateLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  languageBtn.textContent = t('language');
  
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.getAttribute('data-i18n'));
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.placeholder = t(element.getAttribute('data-i18n-placeholder'));
  });
}

// Helper function to hide all screens and modals
function hideAllScreens() {
  hideElement(homeScreen);
  hideElement(profileScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(locationModal);
  hideElement(authModal);
  hideElement(languageModal);
  hideElement(stampModal);
  hideElement(manualModal);
}

function showHome() {
  hideElement(profileScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(locationModal);
  hideElement(authModal);
  hideElement(languageModal);
  hideElement(stampModal);
  hideElement(manualModal);
  showElement(homeScreen);
  qrTab.classList.add('active');
  profileTab.classList.remove('active');
  stopScanner();
}

function showProfile() {
  hideElement(homeScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(locationModal);
  hideElement(authModal);
  hideElement(languageModal);
  hideElement(stampModal);
  hideElement(manualModal);
  showElement(profileScreen);
  qrTab.classList.remove('active');
  profileTab.classList.add('active');
  stopScanner();
}

async function startScanner(type) {
  activeScanType = type;
  scannerModeLabel.textContent = type === 'recompensa' ? t('scan-reward') : t('scan-card');
  document.getElementById('scannerLocation').textContent = selectedLocation;
  hideElement(homeScreen);
  hideElement(profileScreen);
  showElement(scannerScreen);

  try {
    scannerStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false,
    });
    video.srcObject = scannerStream;
    await video.play();
    scanning = true;
    tick();
  } catch (error) {
    alert('No se pudo acceder a la cámara.');
    showHome();
  }
}

function stopScanner() {
  scanning = false;
  if (scannerStream) {
    scannerStream.getTracks().forEach((track) => track.stop());
    scannerStream = null;
  }
}

function tick() {
  if (!scanning) return;
  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: 'attemptBoth',
    });

    if (code && code.data) {
      scanning = false;
      lastDetectedCode = code.data;
      openStampModal();
      return;
    }
  }
  requestAnimationFrame(tick);
}

function openResultModal(code) {
  resultText.textContent = `${t('scan-card')}: ${code}`;
  customerForm.reset();
  hideAllScreens();
  showElement(resultModal);
}

function openStampModal() {
  hideAllScreens();
  showElement(stampModal);
}

// Event Listeners
scanCardBtn.addEventListener('click', () => startScanner('tarjeta'));
scanRewardBtn.addEventListener('click', () => startScanner('recompensa'));
languageBtn.addEventListener('click', () => {
  hideElement(homeScreen);
  hideElement(profileScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(locationModal);
  hideElement(authModal);
  hideElement(stampModal);
  hideElement(manualModal);
  showElement(languageModal);
});

qrTab.addEventListener('click', showHome);
profileTab.addEventListener('click', showProfile);

backToHomeBtn.addEventListener('click', showHome);
closeScannerBtn.addEventListener('click', showHome);
cancelScanBtn.addEventListener('click', showHome);
closeResultBtn.addEventListener('click', showHome);

continueStampBtn.addEventListener('click', () => {
  showElement(resultModal);
  hideElement(stampModal);
});

cancelStampBtn.addEventListener('click', showHome);

manualBtn.addEventListener('click', () => {
  hideElement(profileScreen);
  showElement(manualModal);
});

closeManualModalBtn.addEventListener('click', showProfile);

locationCard.addEventListener('click', () => {
  hideElement(homeScreen);
  hideElement(profileScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(languageModal);
  hideElement(stampModal);
  hideElement(manualModal);
  showElement(locationModal);
});

closeLocationModalBtn.addEventListener('click', showHome);

document.querySelectorAll('.location-option').forEach(option => {
  option.addEventListener('click', () => {
    selectedLocation = option.getAttribute('data-location');
    document.getElementById('selectedLocation').textContent = selectedLocation;
    showHome();
  });
});

customerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const customerData = {
    tipo: activeScanType,
    qr: lastDetectedCode,
    nombre: customerName.value.trim(),
    correo: customerEmail.value.trim(),
    telefono: customerPhone.value.trim(),
    fecha: new Date().toISOString(),
  };

  const stored = JSON.parse(localStorage.getItem('clientes') || '[]');
  stored.push(customerData);
  localStorage.setItem('clientes', JSON.stringify(stored));

  alert(t('save'));
  showHome();
});

logoutBtn.addEventListener('click', () => {
  isLoginMode = true;
  authForm.reset();
  authTitle.textContent = t('login');
  switchAuthModeBtn.textContent = t('no-account');
  authSubmitBtn.textContent = t('login');
  hideElement(profileScreen);
  hideElement(homeScreen);
  hideElement(scannerScreen);
  hideElement(resultModal);
  hideElement(locationModal);
  hideElement(languageModal);
  hideElement(stampModal);
  hideElement(manualModal);
  showElement(authModal);
});

closeAuthModalBtn.addEventListener('click', showHome);

switchAuthModeBtn.addEventListener('click', () => {
  isLoginMode = !isLoginMode;
  authForm.reset();
  if (isLoginMode) {
    authTitle.textContent = t('login');
    switchAuthModeBtn.textContent = t('no-account');
    authSubmitBtn.textContent = t('login');
  } else {
    authTitle.textContent = t('register');
    switchAuthModeBtn.textContent = t('already-account');
    authSubmitBtn.textContent = t('register');
  }
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const userData = {
    email: authEmail.value.trim(),
    password: authPassword.value.trim(),
    mode: isLoginMode ? 'login' : 'register',
  };
  
  localStorage.setItem('currentUser', JSON.stringify(userData));
  alert(isLoginMode ? 'Sesión iniciada' : 'Cuenta creada');
  showHome();
});

closeLanguageModalBtn.addEventListener('click', showHome);

document.querySelectorAll('.language-option').forEach(button => {
  button.addEventListener('click', () => {
    const lang = button.getAttribute('data-language');
    updateLanguage(lang);
    showHome();
  });
});

// Initialize
updateLanguage(currentLanguage);
showHome();
