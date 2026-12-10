// Shared navigation and small progressive enhancements.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
console.log("Main.js loaded on About page");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Dynamic Company Experience Counter

const foundingDate = new Date(1999, 2, 19, 0, 0, 0);
// Example: 15 June 2016
// Month starts at 0: January = 0, June = 5

function updateCompanyYears() {
    const yearsElement = document.getElementById("company-years");

    if (!yearsElement) return;

    const today = new Date();

    let years = today.getFullYear() - foundingDate.getFullYear();

    const anniversary = new Date(foundingDate);
    anniversary.setFullYear(foundingDate.getFullYear() + years);

    if (today < anniversary) {
        years--;
    }

    yearsElement.textContent = years;
}

// Update immediately
updateCompanyYears();

// Check every minute for an anniversary
setInterval(updateCompanyYears, 60000);

// ==========================================
// SUMAK TRADERS - CENTRAL WEBSITE INFORMATION
// ==========================================

const SITE_INFO = {
    email: "yash@sumak.co.in",
    phone: "+917875040069",
    companyName: "Sumak Traders LLP",
    address: "J-540/136, Near Anucool Chowk, MIDC Bhosari, Pune - 411026",
    googleMapsLink: "https://maps.app.goo.gl/s39tz1xu8pAgpXx4A",
    vision: "ACHIEVING THE POSITION OF A LEADING TECHNO-COMMERCIAL SOLUTION PROVIDER IN ABRASIVES FOCUSING ON NON-WOVEN, COATED AND SUPER ABRASIVES &amp; RENOWONED SUPPLIER FOR CUTTING TOOLS AND AEROSOL LUBRCATION WITH OVERALL GROWTH OF EMPLOYEE.",
    mission: "WE AT SUMAK, PROVIDING TECHNO COMMERCIAL SOLUTIONS IN ABRASIVES, AEROSOLS AND CUTTING TOOLS TO VARIOUS INDUSTRIES BY UNDERSTANDING THEIR APPLICATION IN FOUNDRY, FORGING, PHARMA; AUTO ANCILLARY BY STRONG TECHNICAL DISTRIBUTION NETWORK."
};

// ==========================================
// APPLY CENTRAL WEBSITE INFORMATION
// ==========================================

document.querySelectorAll('[data-site]').forEach(element => {
    const key = element.dataset.site;
    const value = SITE_INFO[key];

    if (!value) return;

    // Update visible text
    element.textContent = value;

    // Update clickable email/phone links
    if (element.dataset.siteLink === "mailto") {
        element.href = `mailto:${value}`;
    }

    if (element.dataset.siteLink === "tel") {
        element.href = `tel:${value.replace(/\s/g, "")}`;
    }

    if (element.dataset.siteLink === "address") {
        element.href = SITE_INFO.googleMapsLink;
    }
});
