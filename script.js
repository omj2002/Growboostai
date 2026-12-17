"use strict";

const META_PIXEL_ID = "2184657978832880";
const TELEGRAM_URL = "YOUR_TELEGRAM_LINK";
const CONSENT_STORAGE_KEY = "kom_marketing_consent";
const PIXEL_SCRIPT_URL = "https://connect.facebook.net/en_US/fbevents.js";

let pixelInitialized = false;
let consentWithdrawn = false;

/**
 * Reads the persisted consent decision from localStorage.
 * Returns "accepted", "rejected", or null when no decision exists.
 */
function getConsentDecision() {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "rejected") {
      return value;
    }
  } catch (_) {
    // Ignore storage access errors and treat as undecided.
  }
  return null;
}

/**
 * Persists the visitor's consent decision in localStorage.
 */
function saveConsentDecision(decision) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, decision);
  } catch (_) {
    // Ignore storage access errors.
  }
}

/**
 * Initializes Meta Pixel strictly after explicit marketing cookie consent.
 * Prevents duplicate initialization and never runs when consent is rejected or missing.
 */
function initializeMetaPixel() {
  if (getConsentDecision() !== "accepted" || consentWithdrawn) {
    return false;
  }

  if (pixelInitialized) {
    return true;
  }

  pixelInitialized = true;

  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      if (consentWithdrawn || getConsentDecision() !== "accepted") {
        return;
      }
      n.callMethod
        ? n.callMethod.apply(n, arguments)
        : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", PIXEL_SCRIPT_URL);

  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
  return true;
}

/**
 * Stops future Meta Pixel events if a visitor withdraws previously granted consent.
 */
function disableMetaPixelTracking() {
  consentWithdrawn = true;
  if (typeof window.fbq === "function") {
    try {
      window.fbq("consent", "revoke");
    } catch (_) {
      // Ignore if fbq cannot process revoke.
    }
    window.fbq = function () {};
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const cookieBanner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("cookie-accept-btn");
  const rejectBtn = document.getElementById("cookie-reject-btn");
  const bannerPrivacyBtn = document.getElementById("banner-privacy-link");

  const privacySettingsBtn = document.getElementById("privacy-settings-btn");
  const privacyPolicyBtn = document.getElementById("privacy-policy-btn");
  const privacyModal = document.getElementById("privacy-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalAcceptBtn = document.getElementById("modal-accept-btn");
  const modalRejectBtn = document.getElementById("modal-reject-btn");
  const consentStatusText = document.getElementById("consent-status-text");

  const telegramAnchor = document.getElementById("telegram-link");
  if (telegramAnchor && TELEGRAM_URL && TELEGRAM_URL !== "YOUR_TELEGRAM_LINK") {
    telegramAnchor.setAttribute("href", TELEGRAM_URL);
  }

  function updateConsentStatusLabel() {
    const decision = getConsentDecision();
    if (decision === "accepted") {
      consentStatusText.textContent = "Accepted (Meta Pixel enabled)";
    } else if (decision === "rejected") {
      consentStatusText.textContent = "Rejected (No tracking active)";
    } else {
      consentStatusText.textContent = "Not decided";
    }
  }

  function showBanner() {
    cookieBanner.hidden = false;
  }

  function hideBanner() {
    cookieBanner.hidden = true;
  }

  function openPrivacyModal() {
    updateConsentStatusLabel();
    privacyModal.hidden = false;
    modalCloseBtn.focus();
  }

  function closePrivacyModal() {
    privacyModal.hidden = true;
  }

  function handleAcceptConsent() {
    consentWithdrawn = false;
    saveConsentDecision("accepted");
    hideBanner();
    updateConsentStatusLabel();
    initializeMetaPixel();
  }

  function handleRejectConsent() {
    saveConsentDecision("rejected");
    disableMetaPixelTracking();
    hideBanner();
    updateConsentStatusLabel();
  }

  // Initial load: never assume consent.
  const existingDecision = getConsentDecision();
  if (existingDecision === "accepted") {
    initializeMetaPixel();
  } else if (existingDecision === null) {
    showBanner();
  }
  updateConsentStatusLabel();

  acceptBtn.addEventListener("click", handleAcceptConsent);
  rejectBtn.addEventListener("click", handleRejectConsent);

  modalAcceptBtn.addEventListener("click", function () {
    handleAcceptConsent();
    closePrivacyModal();
  });

  modalRejectBtn.addEventListener("click", function () {
    handleRejectConsent();
    closePrivacyModal();
  });

  bannerPrivacyBtn.addEventListener("click", openPrivacyModal);
  privacySettingsBtn.addEventListener("click", openPrivacyModal);
  privacyPolicyBtn.addEventListener("click", openPrivacyModal);
  modalCloseBtn.addEventListener("click", closePrivacyModal);

  privacyModal.addEventListener("click", function (event) {
    if (event.target === privacyModal) {
      closePrivacyModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !privacyModal.hidden) {
      closePrivacyModal();
    }
  });
});
