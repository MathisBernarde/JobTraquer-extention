const ATS_KEYWORDS = [
  "lever.co",
  "greenhouse.io",
  "talentsoft",
  "workday",
  "myworkdayjobs",
  "taleo",
  "smartrecruiters"
];

const APPLY_KEYWORDS = [
  "postuler",
  "candidature",
  "apply",
  "application",
  "soumettre"
];

const LDM_REGEX = /\b(lettre de motivation|cover letter|motivation)\b/i;
const EXPERIENCE_REGEX = /(\d+\+?\s*(?:ans|an|years?|yrs?)(?:\s+d[' ]exp(?:e|é)rience)?)/i;
const DATE_RANGE_REGEX =
  /((?:janv(?:ier)?|fev(?:rier)?|mars|avr(?:il)?|mai|juin|juil(?:let)?|aou?t|sept(?:embre)?|oct(?:obre)?|nov(?:embre)?|dec(?:embre)?|\d{1,2}\/\d{4}|\d{4})\s*(?:-|a|au|to)\s*(?:janv(?:ier)?|fev(?:rier)?|mars|avr(?:il)?|mai|juin|juil(?:let)?|aou?t|sept(?:embre)?|oct(?:obre)?|nov(?:embre)?|dec(?:embre)?|\d{1,2}\/\d{4}|\d{4}|present|auj(?:ourd)?hui))/i;
const STUDY_REGEX =
  /\b(bac\+?\d|master|licence|bachelor|doctorat|phd|ingenieur|ecole d[' ]ingenieur)\b/i;
const SALARY_REGEX = 
  /((?:\d{2,3}[kK]|\d{2,3}\s*000)(?:\s*-\s*(?:\d{2,3}[kK]|\d{2,3}\s*000))?\s*(?:€|\$|£|euros?)?(?:\s*(?:brut|net))?(?:\s*\/?\s*(?:an|mois|year|month))?)/i;
const LOCATION_REGEX =
  /\b(?:paris|lyon|marseille|lille|bordeaux|nantes|toulouse|rennes|strasbourg|nice|remote|hybride|teletravail|france|belgique|suisse|luxembourg)\b/i;
const TECHNO_KEYWORDS = [
  "javascript",
  "typescript",
  "react",
  "vue",
  "angular",
  "node.js",
  "node",
  "python",
  "java",
  "c#",
  ".net",
  "php",
  "laravel",
  "symfony",
  "sql",
  "postgresql",
  "mysql",
  "mongodb",
  "docker",
  "kubernetes",
  "aws",
  "azure",
  "gcp",
  "git"
];



function inferCompanyName() {
  const specificSelectors = [
    '.jobs-unified-top-card__company-name', // LinkedIn
    '.job-details-jobs-unified-top-card__company-name', // LinkedIn
    '[data-company-name="true"]', // Indeed
    '.jobsearch-JobInfoHeader-companyName', // Indeed
    '[data-testid="job-metadata-company"]', // WTTJ
    '[data-testid="job-header-company-name"]' // WTTJ
  ];

  for (const selector of specificSelectors) {
    const node = document.querySelector(selector);
    if (node && node.textContent) {
      const text = node.textContent.trim();
      if (text) return text;
    }
  }

  const genericSelectors = [
    'meta[property="og:site_name"]',
    'meta[name="application-name"]',
    'meta[name="twitter:site"]',
    '[data-company]',
    ".company",
    ".company-name",
    "[class*='company']"
  ];

  const blacklist = [
    "linkedin", "indeed", "welcome to the jungle", "glassdoor", "monster", "hellowork", "apec", "pole emploi", "france travail"
  ];

  for (const selector of genericSelectors) {
    const node = document.querySelector(selector);
    if (!node) continue;

    const attrValue =
      node.getAttribute("content") ||
      node.getAttribute("data-company") ||
      node.textContent ||
      "";
    const clean = attrValue.trim();
    if (clean) {
      const cleanLower = clean.toLowerCase();
      const isBlacklisted = blacklist.some(b => cleanLower.includes(b));
      if (!isBlacklisted) return clean.replace(/^@/, "");
    }
  }

  return "Entreprise inconnue";
}

function extractJobTitle() {
  const selectors = [
    '.job-details-jobs-unified-top-card__job-title', // LinkedIn
    '.jobsearch-JobInfoHeader-title', // Indeed
    '[data-testid="job-header-title"]' // WTTJ
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && el.textContent) return el.textContent.trim();
  }
  return document.querySelector("h1")?.textContent?.trim() || document.title?.trim() || "Poste non renseigné";
}

function detectJobContext() {
  const url = window.location.href.toLowerCase();
  const text = (document.body?.innerText || "").toLowerCase();
  const dom = document.documentElement?.innerHTML?.toLowerCase() || "";

  const atsDetected = ATS_KEYWORDS.some((keyword) => url.includes(keyword) || dom.includes(keyword));
  const applyDetected = APPLY_KEYWORDS.some((keyword) => text.includes(keyword) || url.includes(keyword));
  const ldmRequired = LDM_REGEX.test(text);

  if (!atsDetected && !applyDetected) {
    return null;
  }

  return {
    entreprise: inferCompanyName(),
    poste: extractJobTitle(),
    date: new Date().toISOString().slice(0, 10),
    url: window.location.href,
    ldm_requise: ldmRequired,
    statut: "Envoyé"
  };
}

function matchFirst(regex, text, fallback = "Non précisé") {
  const found = text.match(regex);
  return found?.[1]?.trim() || found?.[0]?.trim() || fallback;
}

function normalizeSpaces(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTechnologies(text) {
  const lower = text.toLowerCase();
  const found = TECHNO_KEYWORDS.filter((tech) => lower.includes(tech.toLowerCase()));
  return found.slice(0, 8);
}

function extractPeriod(text) {
  const range = text.match(DATE_RANGE_REGEX);
  if (range?.[1] || range?.[0]) {
    return normalizeSpaces(range[1] || range[0]);
  }

  const startOnlyRegex =
    /\b(?:debut|d[ée]marrage|start|a partir de|disponible des?|disponibilit[ée])\b\s*[:\-]?\s*([a-zA-Z0-9\/\-\s]{3,30})/i;
  const startMatch = text.match(startOnlyRegex);
  if (startMatch?.[1]) {
    return `Début: ${normalizeSpaces(startMatch[1])} (fin non précisée)`;
  }

  return "Non précisé";
}

function extractJobRecap() {
  const fullText = document.body?.innerText || "";
  return {
    experience: matchFirst(EXPERIENCE_REGEX, fullText),
    periode: extractPeriod(fullText),
    lieu: matchFirst(LOCATION_REGEX, fullText),
    etudes: matchFirst(STUDY_REGEX, fullText),
    salaire: matchFirst(SALARY_REGEX, fullText, "Non précisé"),
    technologies: extractTechnologies(fullText)
  };
}

function buildPayloadFromPage() {
  const baseContext = detectJobContext();
  return {
    ...(baseContext || {
      entreprise: inferCompanyName(),
      poste: extractJobTitle(),
      date: new Date().toISOString().slice(0, 10),
      url: window.location.href,
      ldm_requise: LDM_REGEX.test(document.body?.innerText || ""),
      statut: "Envoyé"
    }),
    recap: extractJobRecap()
  };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.action === "FORCE_SCRAPE") {
    try {
      const payload = buildPayloadFromPage();
      sendResponse({ ok: true, data: payload });
    } catch (error) {
      sendResponse({ ok: false, error: error?.message || "Echec du scraping forcé" });
    }
    return true;
  }
});

function createFloatingButton() {
  if (document.getElementById("jobtracker-floating-btn")) return;

  const btn = document.createElement("button");
  btn.id = "jobtracker-floating-btn";
  btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>`;
  btn.title = "Sauvegarder dans JobTracker";
  
  Object.assign(btn.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.4)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "2147483647",
    transition: "all 0.2s ease"
  });

  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.1)";
    btn.style.backgroundColor = "#1d4ed8";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
    btn.style.backgroundColor = "#2563eb";
  });

  btn.addEventListener("click", () => {
    const payload = buildPayloadFromPage();
    btn.style.opacity = "0.7";
    btn.style.transform = "scale(0.9)";
    
    chrome.runtime.sendMessage({ action: "ADD_APPLICATION", payload }, (response) => {
      btn.style.opacity = "1";
      btn.style.transform = "scale(1)";
      if (response?.ok) {
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        btn.style.backgroundColor = "#10b981";
        setTimeout(() => {
          btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>`;
          btn.style.backgroundColor = "#2563eb";
        }, 2000);
      } else {
        btn.style.backgroundColor = "#ef4444";
      }
    });
  });

  document.body.appendChild(btn);
}

// Initialization
chrome.storage.local.get(["showQuickBtn"], (result) => {
  if (result.showQuickBtn !== 'false') {
    createFloatingButton();
  }
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === "local" && changes.showQuickBtn) {
    if (changes.showQuickBtn.newValue === 'false') {
      const btn = document.getElementById("jobtracker-floating-btn");
      if (btn) btn.remove();
    } else {
      createFloatingButton();
    }
  }
});
