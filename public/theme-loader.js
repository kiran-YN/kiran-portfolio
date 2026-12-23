import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDK-swkjOptAw0afpodIxuGPePKT3RIhh8",
  authDomain: "kiran-yn-portfolio.firebaseapp.com",
  databaseURL: "https://kiran-yn-portfolio-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kiran-yn-portfolio",
  storageBucket: "kiran-yn-portfolio.firebasestorage.app",
  messagingSenderId: "864336552733",
  appId: "1:864336552733:web:efa3b666d9cde292bdf7f4",
  measurementId: "G-RJDG3DVF6L"
};

const STORAGE_KEY = "kiran_portfolio_theme_v1";

const GOOGLE_FONTS = {
  "Inter": "Inter:wght@400;500;600;700;800",
  "Poppins": "Poppins:wght@400;500;600;700",
  "Plus Jakarta Sans": "Plus+Jakarta+Sans:wght@400;500;600;700;800",
  "Roboto": "Roboto:wght@400;500;700",
  "Open Sans": "Open+Sans:wght@400;500;600;700",
  "Merriweather": "Merriweather:wght@400;700",
  "JetBrains Mono": "JetBrains+Mono:wght@400;500;700"
};

function applyTheme(theme) {
  if (!theme) return;

  const fontName = theme.fontFamily || "Inter";
  const fontSize = Number(theme.baseSize) || 15;
  const primaryColor = theme.primaryColor || "#2563eb";
  const bgColor = theme.bgColor || "";

  // Load Google Font stylesheet if applicable
  if (GOOGLE_FONTS[fontName]) {
    const linkId = "dynamic-google-font";
    let linkEl = document.getElementById(linkId);
    const href = `https://fonts.googleapis.com/css2?family=${GOOGLE_FONTS[fontName]}&display=swap`;
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.id = linkId;
      linkEl.rel = "stylesheet";
      document.head.appendChild(linkEl);
    }
    if (linkEl.href !== href) linkEl.href = href;
  }

  let fontStack = `'${fontName}', system-ui, -apple-system, sans-serif`;
  if (fontName === "Times New Roman") {
    fontStack = `'Times New Roman', Times, serif`;
  } else if (fontName === "Merriweather") {
    fontStack = `'Merriweather', Georgia, serif`;
  } else if (fontName === "JetBrains Mono") {
    fontStack = `'JetBrains Mono', monospace`;
  } else if (fontName === "System UI") {
    fontStack = `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;
  }

  const styleId = "dynamic-theme-overrides";
  let styleEl = document.getElementById(styleId);
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    :root {
      --blue: ${primaryColor};
    }
    body {
      font-family: ${fontStack} !important;
      font-size: ${fontSize}px;
      ${bgColor ? `background-color: ${bgColor} !important;` : ""}
    }
  `;
}

// 1. Apply cached theme instantly
try {
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) applyTheme(JSON.parse(cached));
} catch (_) {}

// 2. Refresh latest theme from Firebase RTDB
try {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  const db = getDatabase(app);
  get(ref(db, "portfolio/theme"))
    .then((snap) => {
      if (snap.exists()) {
        const theme = snap.val();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
        applyTheme(theme);
      }
    })
    .catch((err) => console.warn("Theme load skipped:", err.message));
} catch (err) {
  console.warn("Firebase theme init skipped:", err.message);
}