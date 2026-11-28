(function () {
  'use strict';

  // -----------------------------------------------------------------------
  // BILINGUAL TRANSLATION DICTIONARY
  // -----------------------------------------------------------------------
        // -----------------------------------------------------------------------
  // STATE & LOCAL STORAGE PERSISTENCE
  // -----------------------------------------------------------------------
  const STORAGE_KEY = 'svms_lang_pref';
  let currentLang = 'en';

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'te' || saved === 'en') {
      currentLang = saved;
    }
  } catch (e) {
    // Fallback gracefully if localStorage restricted
    console.warn('localStorage not available', e);
  }

  // Check URL param ?lang=te or ?lang=en (allows direct linking)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang === 'te' || urlLang === 'en') {
      currentLang = urlLang;
    }
  } catch (e) {}

  // -----------------------------------------------------------------------
  // APPLY LANGUAGE TO DOM
  // -----------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    const dict = window.SVMS_TRANSLATIONS[lang] || window.SVMS_TRANSLATIONS.en;

    // Update elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update Toggle Buttons
    const pillEn = document.getElementById('pillEn');
    const pillTe = document.getElementById('pillTe');
    if (pillEn && pillTe) {
      if (lang === 'te') {
        pillTe.classList.add('active');
        pillEn.classList.remove('active');
      } else {
        pillEn.classList.add('active');
        pillTe.classList.remove('active');
      }
    }

    // Update Material Links Prefilled Text
    updateMaterialCardLinks(lang);
  }

  function updateMaterialCardLinks(lang) {
    const sandLink = document.querySelector('[data-material="sand"]');
    const bricksLink = document.querySelector('[data-material="bricks"]');
    const gravelLink = document.querySelector('[data-material="gravel"]');

    let sandText, bricksText, gravelText;
    if (lang === 'te') {
      sandText = encodeURIComponent("నమస్తే రవి గారు, పెన్నా నది ఇసుక ఈరోజు రేటు ఎంత? కావలి/నెల్లూరు డెలివరీ వివరాలు కావాలి.");
      bricksText = encodeURIComponent("నమస్తే రవి గారు, ఎరుపు ఇటుకలు మరియు సిమెంట్ బ్లాక్స్ ఈరోజు రేటు ఎంత? వివరాలు కావాలి.");
      gravelText = encodeURIComponent("నమస్తే రవి గారు, కంకర రాళ్లు (6mm/12mm/20mm), గులక రాళ్ల ఈరోజు రేటు ఎంత? కావలి/నెల్లూరు డెలివరీ కావాలి.");
    } else {
      sandText = encodeURIComponent("Namaste Ravi garu, what is today's rate for Penna River Sand delivered in Kavali?");
      bricksText = encodeURIComponent("Namaste Ravi garu, what is today's rate for Red Bricks and Cement Blocks in Kavali?");
      gravelText = encodeURIComponent("Namaste Ravi garu, what is today's rate for Gravel (6mm/12mm/20mm) and Pebbles in Kavali?");
    }

    if (sandLink) sandLink.href = 'https://wa.me/919963192134?text=' + sandText;
    if (bricksLink) bricksLink.href = 'https://wa.me/919963192134?text=' + bricksText;
    if (gravelLink) gravelLink.href = 'https://wa.me/919963192134?text=' + gravelText;
  }

  // Initialize Live Date on Docket
  function initLiveDocketDate() {
    const dateEl = document.getElementById('docketLiveDate');
    if (!dateEl) return;
    const now = new Date();
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-IN', options);
  }

  // -----------------------------------------------------------------------
  // FORM HANDLING & WHATSAPP MESSAGE BUILDER
  // -----------------------------------------------------------------------
  const form = document.getElementById('orderEnquiryForm');
  const fallbackBox = document.getElementById('fallbackBox');
  const fallbackTextDisplay = document.getElementById('fallbackTextDisplay');
  const fallbackOpenLink = document.getElementById('fallbackOpenLink');
  const fallbackCopyBtn = document.getElementById('fallbackCopyBtn');
  const copyBtnText = document.getElementById('copyBtnText');

  function validateField(inputEl, errorEl) {
    if (!inputEl) return true;
    const val = inputEl.value.trim();
    let valid = true;

    if (inputEl.id === 'clientPhone') {
      // Check for at least 10 digits
      const digits = val.replace(/\D/g, '');
      valid = digits.length >= 10;
    } else if (inputEl.id === 'clientQuantity') {
      const num = parseFloat(val);
      valid = !isNaN(num) && num > 0;
    } else {
      valid = val.length > 0;
    }

    if (!valid) {
      inputEl.classList.add('error');
      if (errorEl) errorEl.classList.add('visible');
    } else {
      inputEl.classList.remove('error');
      if (errorEl) errorEl.classList.remove('visible');
    }

    return valid;
  }

  if (form) {
    // Clear errors on input
    const nameInput = document.getElementById('clientName');
    const phoneInput = document.getElementById('clientPhone');
    const qtyInput = document.getElementById('clientQuantity');
    const locInput = document.getElementById('clientLocation');

    if (nameInput) nameInput.addEventListener('input', () => validateField(nameInput, document.getElementById('nameError')));
    if (phoneInput) phoneInput.addEventListener('input', () => validateField(phoneInput, document.getElementById('phoneError')));
    if (qtyInput) qtyInput.addEventListener('input', () => validateField(qtyInput, document.getElementById('qtyError')));
    if (locInput) locInput.addEventListener('input', () => validateField(locInput, document.getElementById('locError')));

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const isNameValid = validateField(nameInput, document.getElementById('nameError'));
      const isPhoneValid = validateField(phoneInput, document.getElementById('phoneError'));
      const isQtyValid = validateField(qtyInput, document.getElementById('qtyError'));
      const isLocValid = validateField(locInput, document.getElementById('locError'));

      if (!isNameValid || !isPhoneValid || !isQtyValid || !isLocValid) {
        // Focus on first invalid
        const firstError = form.querySelector('.form-input.error');
        if (firstError) firstError.focus();
        return;
      }

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const materialSelect = document.getElementById('clientMaterial');
      const material = materialSelect ? materialSelect.value : 'Penna River Sand';
      const qty = qtyInput.value.trim();
      const unitSelect = document.getElementById('clientUnit');
      const unit = unitSelect ? unitSelect.value : 'Load';
      const location = locInput.value.trim();
      const notesInput = document.getElementById('clientNotes');
      const notes = notesInput ? notesInput.value.trim() : '';

      // Construct message based on current language
      let message = "";
      if (currentLang === 'te') {
        message = "నమస్తే రవి గారు, నాకు మెటీరియల్ ఆర్డర్ / ధర వివరాలు కావాలి.\n" +
          "• మెటీరియల్: " + material + "\n" +
          "• పరిమాణం: " + qty + " " + unit + "\n" +
          "• నిర్మాణ స్థలం (డెలివరీ): " + location + "\n" +
          "• నా పేరు: " + name + "\n" +
          "• ఫోన్ నంబర్: " + phone;
        if (notes) {
          message += "\n• ఇతర వివరాలు: " + notes;
        }
      } else {
        message = "Namaste Ravi garu, I need a quote and dispatch details for construction materials.\n" +
          "• Material: " + material + "\n" +
          "• Quantity: " + qty + " " + unit + "\n" +
          "• Delivery Location: " + location + "\n" +
          "• Customer Name: " + name + "\n" +
          "• Phone: " + phone;
        if (notes) {
          message += "\n• Notes: " + notes;
        }
      }

      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = "https://wa.me/919963192134?text=" + encodedMsg;

      // Always display the fallback box so user has certainty
      if (fallbackBox && fallbackTextDisplay && fallbackOpenLink) {
        fallbackTextDisplay.textContent = message;
        fallbackOpenLink.href = whatsappUrl;
        fallbackBox.classList.add('visible');
        fallbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Try opening WhatsApp in new tab
      const win = window.open(whatsappUrl, '_blank');
      if (!win || win.closed || typeof win.closed === 'undefined') {
        // Popup was blocked: fallback link is already displayed visibly!
        console.info('WhatsApp window popup blocked; fallback link is available');
      }
    });
  }

  // Copy Fallback Message Button
  if (fallbackCopyBtn) {
    fallbackCopyBtn.addEventListener('click', function () {
      if (!fallbackTextDisplay) return;
      const text = fallbackTextDisplay.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          const originalText = copyBtnText ? copyBtnText.textContent : 'Copy Message';
          if (copyBtnText) copyBtnText.textContent = (currentLang === 'te') ? 'కాపీ చేయబడింది!' : 'Copied!';
          setTimeout(function () {
            if (copyBtnText) copyBtnText.textContent = originalText;
          }, 2500);
        }).catch(function () {
          fallbackSelectCopy(fallbackTextDisplay);
        });
      } else {
        fallbackSelectCopy(fallbackTextDisplay);
      }
    });
  }

  function fallbackSelectCopy(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    try {
      document.execCommand('copy');
      alert((currentLang === 'te') ? 'సందేశం కాపీ చేయబడింది.' : 'Message copied to clipboard.');
    } catch (err) {}
  }

  // Language Switcher Button Event
  const langToggleBtn = document.getElementById('langToggleBtn');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      const nextLang = (currentLang === 'en') ? 'te' : 'en';
      applyLanguage(nextLang);
    });
  }

  // Initial Setup
  initLiveDocketDate();
  applyLanguage(currentLang);

})();
