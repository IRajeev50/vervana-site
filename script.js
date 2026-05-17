(function () {
  const root = document.documentElement;
  const savedLang = localStorage.getItem("vervana-language") || "en";
  const langButton = document.querySelector("[data-language-toggle]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const forms = document.querySelectorAll("[data-contact-form]");
  const allForms = document.querySelectorAll("form");

  function setLanguage(lang) {
    root.lang = lang === "hi" ? "hi" : "en";
    root.classList.toggle("lang-hi", lang === "hi");
    localStorage.setItem("vervana-language", lang);
    if (langButton) {
      langButton.textContent = lang === "hi" ? "EN" : "हिंदी";
      langButton.setAttribute("aria-label", lang === "hi" ? "Switch to English" : "Switch to Hindi");
    }
  }

  setLanguage(savedLang);

  if (langButton) {
    langButton.addEventListener("click", () => {
      setLanguage(root.lang === "hi" ? "en" : "hi");
    });
  }

  if (menuButton) {
    menuButton.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", document.body.classList.contains("menu-open").toString());
    });
  }

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activateTab(button.dataset.tabTarget);
    });
  });

  function activateTab(target) {
    if (!target) return;
    tabButtons.forEach((item) => item.classList.toggle("active", item.dataset.tabTarget === target));
    forms.forEach((form) => form.classList.toggle("active", form.dataset.contactForm === target));
  }

  function activateTabFromHash() {
    const target = window.location.hash.replace("#", "");
    if (["fpo", "buyer", "partner"].includes(target)) {
      activateTab(target);
    }
  }

  activateTabFromHash();
  window.addEventListener("hashchange", activateTabFromHash);

  allForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent = root.lang === "hi"
          ? "धन्यवाद. आपकी जानकारी दर्ज हो गई है. कृपया इसे उत्पादन ईमेल/CRM से जोड़ें."
          : "Thank you. Your details are captured in this prototype. Connect this form to production email/CRM before launch.";
      }
      form.reset();
    });
  });
})();
