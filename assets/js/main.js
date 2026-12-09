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
    address: "J-540/136, Near Anucool Chowk, MIDC Bhosari, Pune - 411026"
    accountassociate: "Sumak is a growing organization focused on delivering reliable, customer-centered services and solutions. The company values integrity, accuracy, and long-term client relationships, creating a supportive environment for accounting and finance professionals. Team members are encouraged to collaborate, develop their expertise, and contribute to improving internal processes. Sumak offers opportunities for skill development, professional growth, and meaningful involvement in day-to-day business operations. Role Description: The Accounts Associate is a full-time, on-site role based in the Pune/Pimpri-Chinchwad Area. This role involves managing day-to-day accounting activities, including recording transactions, maintaining ledgers, reconciling accounts, and assisting with invoices and payments. The Accounts Associate will support the preparation of invoices, bills, and help address client queries related to accounts. The role also includes maintaining documentation, ensuring compliance with relevant policies and procedures, and supporting month-end and year-end closing activities. Qualifications:

Candidates should possess strong Interpersonal Skills and Customer Service abilities for effective client and internal stakeholder interactions.
Candidates should possess solid Analytical Skills to interpret financial data, identify discrepancies, and support decision-making.
Candidates should possess clear Communication skills to present information accurately and collaborate with team members.
Candidates should possess Account Management capabilities to handle client accounts, track balances, and support billing processes.
Basic to intermediate knowledge of accounting principles and practices.
Proficiency in MS Excel and accounting or ERP software is preferred.
Diploma or degree in Accounting, Finance, Commerce, or a related field.
Ability to work with attention to detail, meet deadlines, and maintain confidentiality of financial information.


This role will be giving preference to Female Candidates first.

All applications should be sent to yash@sumak.co.in, applications will not be reviewed in linkedin."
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
});
