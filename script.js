// WELCOME SCREEN -> REMOVE IT AND SHOW HOME
const welcomeNext = document.getElementById("welcome-next");
const welcomeScreen = document.getElementById("welcome");
const homeScreen = document.getElementById("home");

if (welcomeNext) {
  welcomeNext.addEventListener("click", () => {
    // Completely remove welcome screen from layout
    welcomeScreen.remove();

    // Show feed
    homeScreen.classList.add("is-active");

    // Make home tab active
    document
      .querySelector('.nav-item[data-target="home"]')
      .classList.add("is-active");
  });
}

// Bottom tab navigation: show one "screen" at a time
const navItems = document.querySelectorAll('.bottom-nav .nav-item');
const screens = document.querySelectorAll('.app-main .screen');

navItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;

    // Toggle active nav item
    navItems.forEach((item) => item.classList.remove('is-active'));
    btn.classList.add('is-active');

    // Show the matching screen
    screens.forEach((screen) => {
      if (screen.dataset.screen === target) {
        screen.classList.add('is-active');
      } else {
        screen.classList.remove('is-active');
      }
    });
  });
});

// Hamburger dropdown toggle
const menuBtn = document.querySelector(".ai-menu-btn");
const dropdown = document.querySelector(".ai-dropdown");

if (menuBtn && dropdown) {
  menuBtn.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
  });
}

const closeBtn = document.querySelector(".ai-dropdown-close");

if (closeBtn && dropdown) {
  closeBtn.addEventListener("click", () => {
    dropdown.classList.add("hidden");
  });
}


// Toggle switches inside dropdown
document.querySelectorAll(".ai-switch").forEach(sw => {
  sw.addEventListener("click", () => {
    sw.classList.toggle("active");
  });
});

// Toggle purple language boxes
document.querySelectorAll(".ai-check").forEach(box => {
  box.addEventListener("click", () => {
    box.classList.toggle("active");
  });
});

// Upload popup open/close
const addBtn = document.querySelector(".ai-add-btn");
const uploadPopup = document.querySelector(".upload-popup");
const uploadClose = document.querySelector(".upload-close");

if (addBtn && uploadPopup) {
  addBtn.addEventListener("click", () => {
    uploadPopup.classList.remove("hidden");
  });
}

if (uploadClose) {
  uploadClose.addEventListener("click", () => {
    uploadPopup.classList.add("hidden");
  });
}

// "Start Uploading" button opens upload screen
const startUploadBtn = document.querySelector(".start-uploading-btn");
const uploadScreen = document.querySelector('[data-screen="upload"]');

if (startUploadBtn) {
  startUploadBtn.addEventListener("click", () => {
    // hide all screens
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("is-active"));

    // show upload screen
    uploadScreen.classList.add("is-active");

    // activate Account tab since your screenshot shows it highlighted
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("is-active"));
    document.querySelector('[data-target="ai"]').classList.add("is-active");
  });
}

