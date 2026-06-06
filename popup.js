const STATUS_OPTIONS = ["Envoyé", "En cours", "Relancé", "Entretien", "Négatif", "Positif"];
const statusKeys = {
  "Envoyé": "statusSent",
  "En cours": "statusInProgress",
  "Relancé": "statusFollowUp",
  "Entretien": "statusInterview",
  "Négatif": "statusRejected",
  "Positif": "statusAccepted"
};

const i18n = {
  fr: {
    addBtn: "Ajouter manuellement",
    forceScrapeBtn: "Forcer le scraping",
    settingsTitle: "Paramètres",
    languageLabel: "Langue",
    langAuto: "Système (Auto)",
    themeLabel: "Thème",
    themeAuto: "Système (Auto)",
    themeLight: "Clair",
    themeDark: "Sombre",
    quickBtnLabel: "Bouton rapide",
    quickBtnShow: "Afficher sur la page",
    quickBtnHide: "Masquer",
    closeBtn: "Fermer",
    statTotal: "Total",
    statSent: "Envoyé",
    statInterview: "Entretien",
    statFollowUp: "Relancé",
    searchPlaceholder: "Rechercher entreprise ou poste...",
    sortDateDesc: "Date récente",
    sortDateAsc: "Date ancienne",
    sortCompAsc: "Entreprise A-Z",
    sortCompDesc: "Entreprise Z-A",
    exportXlsx: "Export Excel",
    exportCsv: "Export CSV",
    compPlaceholder: "Entreprise",
    jobPlaceholder: "Poste",
    ldmRequired: "Lettre de motivation requise",
    statusSent: "Envoyé",
    statusInProgress: "En cours",
    statusFollowUp: "Relancé",
    statusInterview: "Entretien",
    statusRejected: "Négatif",
    statusAccepted: "Positif",
    saveBtn: "Enregistrer",
    cancelBtn: "Annuler",
    colId: "ID",
    colCompany: "Entreprise",
    colJob: "Poste",
    colDate: "Date",
    colLdm: "LDM",
    colStatus: "Statut",
    colActions: "Actions",
    noData: "Aucune candidature pour le moment.",
    errMissing: "Entreprise et poste sont obligatoires.",
    errNoTab: "Aucun onglet actif détecté.",
    errScrape: "Impossible de forcer le scraping sur cette page.",
    data: "Données",
    contactMe: "Contactez-moi",
    openSource: "Open Source sur GitHub",
    accentColor: "Couleur d'accentuation",
    bgColor: "Couleur de fond (principale)",
    extWidthLabel: "Largeur de l'extension",
    extWidth600: "Normale (600px)",
    extWidth700: "Large (700px)",
    extWidth800: "Très large (800px)"
  },
  en: {
    addBtn: "Add Manually",
    forceScrapeBtn: "Force Scrape",
    settingsTitle: "Settings",
    languageLabel: "Language",
    langAuto: "System (Auto)",
    themeLabel: "Theme",
    themeAuto: "System (Auto)",
    themeLight: "Light",
    themeDark: "Dark",
    quickBtnLabel: "Quick Button",
    quickBtnShow: "Show on page",
    quickBtnHide: "Hide",
    closeBtn: "Close",
    statTotal: "Total",
    statSent: "Sent",
    statInterview: "Interview",
    statFollowUp: "Follow-up",
    searchPlaceholder: "Search company or job...",
    sortDateDesc: "Newest first",
    sortDateAsc: "Oldest first",
    sortCompAsc: "Company A-Z",
    sortCompDesc: "Company Z-A",
    exportXlsx: "Export Excel",
    exportCsv: "Export CSV",
    compPlaceholder: "Company",
    jobPlaceholder: "Job Title",
    ldmRequired: "Cover Letter Required",
    statusSent: "Sent",
    statusInProgress: "In Progress",
    statusFollowUp: "Follow-up",
    statusInterview: "Interview",
    statusRejected: "Rejected",
    statusAccepted: "Accepted",
    saveBtn: "Save",
    cancelBtn: "Cancel",
    colId: "ID",
    colCompany: "Company",
    colJob: "Job",
    colDate: "Date",
    colLdm: "Cover",
    colStatus: "Status",
    colActions: "Actions",
    noData: "No applications yet.",
    errMissing: "Company and job title are required.",
    errNoTab: "No active tab detected.",
    errScrape: "Cannot force scrape on this page.",
    data: "Data",
    contactMe: "Contact Me",
    openSource: "Open Source on GitHub",
    accentColor: "Accent Color",
    bgColor: "Background Color (main)",
    extWidthLabel: "Extension Width",
    extWidth600: "Normal (600px)",
    extWidth700: "Large (700px)",
    extWidth800: "Extra Large (800px)"
  }
};

const state = {
  applications: [],
  filteredApplications: [],
  editingId: null,
  theme: 'auto',
  lang: 'auto',
  showQuickBtn: 'true',
  accentColor: 'default',
  bgColor: 'default',
  extWidth: '600px'
};

const elements = {
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),
  addBtn: document.getElementById("addBtn"),
  forceScrapeBtn: document.getElementById("forceScrapeBtn"),
  tbody: document.getElementById("applicationsTbody"),
  formSection: document.getElementById("formSection"),
  entrepriseInput: document.getElementById("entrepriseInput"),
  posteInput: document.getElementById("posteInput"),
  dateInput: document.getElementById("dateInput"),
  urlInput: document.getElementById("urlInput"),
  ldmInput: document.getElementById("ldmInput"),
  statutInput: document.getElementById("statutInput"),
  saveBtn: document.getElementById("saveBtn"),
  cancelBtn: document.getElementById("cancelBtn"),
  statTotal: document.getElementById("statTotal"),
  statEnvoye: document.getElementById("statEnvoye"),
  statEntretien: document.getElementById("statEntretien"),
  statRelance: document.getElementById("statRelance"),
  
  mainView: document.getElementById("main-view"),
  settingsBtn: document.getElementById("settingsBtn"),
  settingsView: document.getElementById("settings-view"),
  settingsBack: document.getElementById("settings-back"),
  
  themeSelect: document.getElementById("themeSelect"),
  langSelect: document.getElementById("langSelect"),
  quickBtnSelect: document.getElementById("quickBtnSelect"),
  extWidthSelect: document.getElementById("extWidthSelect"),
  
  accentColorPicker: document.getElementById("accent-color-picker"),
  btnResetAccent: document.getElementById("btn-reset-accent"),
  bgColorPicker: document.getElementById("bg-color-picker"),
  btnResetBg: document.getElementById("btn-reset-bg"),

  btnExportMenu: document.getElementById("btn-export-menu"),
  btnImportMenu: document.getElementById("btn-import-menu"),
  exportOptions: document.getElementById("export-options"),
  importOptions: document.getElementById("import-options"),

  btnExportJson: document.getElementById("btn-export-json"),
  btnExportCsv: document.getElementById("btn-export-csv"),
  btnExportXlsx: document.getElementById("btn-export-xlsx"),

  btnImportJson: document.getElementById("btn-import-json"),
  btnImportCsv: document.getElementById("btn-import-csv"),
  importFileJson: document.getElementById("import-file-json"),
  importFileCsv: document.getElementById("import-file-csv"),
};

function getActiveLang() {
  if (state.lang === 'auto') {
    return navigator.language.startsWith('fr') ? 'fr' : 'en';
  }
  return state.lang;
}

function t(key) {
  const lang = getActiveLang();
  return i18n[lang][key] || i18n.en[key] || key;
}

function updateI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  renderTable(); // Re-render table to translate statuses
}

function applyTheme() {
  if (state.theme === 'dark' || (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

async function loadSettings() {
  const res = await chrome.storage.local.get(["theme", "lang", "showQuickBtn", "accentColor", "bgColor", "extWidth"]);
  state.theme = res.theme || 'auto';
  state.lang = res.lang || 'auto';
  state.showQuickBtn = res.showQuickBtn !== undefined ? res.showQuickBtn : 'true';
  state.accentColor = res.accentColor || 'default';
  state.bgColor = res.bgColor || 'default';
  state.extWidth = res.extWidth || '600px';
  
  elements.themeSelect.value = state.theme;
  elements.langSelect.value = state.lang;
  elements.quickBtnSelect.value = state.showQuickBtn;
  if (elements.extWidthSelect) elements.extWidthSelect.value = state.extWidth;
  
  applyTheme();
  applyAccent();
  applyBgColor();
  applyExtWidth();
  updateI18n();

  const versionEl = document.getElementById('app-version');
  if (versionEl && chrome.runtime && chrome.runtime.getManifest) {
    versionEl.textContent = chrome.runtime.getManifest().version;
  }
}

function applyExtWidth() {
  document.documentElement.style.setProperty('--ext-width', state.extWidth);
  document.body.style.width = state.extWidth;
}

function applyAccent() {
  if (state.accentColor && state.accentColor !== 'default') {
    document.documentElement.style.setProperty('--primary', state.accentColor);
    if (elements.accentColorPicker) elements.accentColorPicker.value = state.accentColor;
  } else {
    document.documentElement.style.removeProperty('--primary');
    if (elements.accentColorPicker) elements.accentColorPicker.value = '#4f46e5';
  }
}

function applyBgColor() {
  if (state.bgColor && state.bgColor !== 'default') {
    document.documentElement.style.setProperty('--bg-main', state.bgColor);
    if (elements.bgColorPicker) elements.bgColorPicker.value = state.bgColor;
  } else {
    document.documentElement.style.removeProperty('--bg-main');
    if (elements.bgColorPicker) elements.bgColorPicker.value = '#f8fafc';
  }
}

elements.themeSelect.addEventListener("change", async (e) => {
  state.theme = e.target.value;
  await chrome.storage.local.set({ theme: state.theme });
  applyTheme();
});

elements.langSelect.addEventListener("change", async (e) => {
  state.lang = e.target.value;
  await chrome.storage.local.set({ lang: state.lang });
  updateI18n();
});

elements.quickBtnSelect.addEventListener("change", async (e) => {
  state.showQuickBtn = e.target.value;
  await chrome.storage.local.set({ showQuickBtn: state.showQuickBtn });
});

elements.extWidthSelect?.addEventListener("change", async (e) => {
  state.extWidth = e.target.value;
  applyExtWidth();
  await chrome.storage.local.set({ extWidth: state.extWidth });
});

elements.accentColorPicker?.addEventListener('input', async (e) => {
  state.accentColor = e.target.value;
  applyAccent();
  await chrome.storage.local.set({ accentColor: state.accentColor });
});
elements.btnResetAccent?.addEventListener('click', async () => {
  state.accentColor = 'default';
  applyAccent();
  await chrome.storage.local.set({ accentColor: state.accentColor });
});

elements.bgColorPicker?.addEventListener('input', async (e) => {
  state.bgColor = e.target.value;
  applyBgColor();
  await chrome.storage.local.set({ bgColor: state.bgColor });
});
elements.btnResetBg?.addEventListener('click', async () => {
  state.bgColor = 'default';
  applyBgColor();
  await chrome.storage.local.set({ bgColor: state.bgColor });
});

function animateViewTransition(hideEl, showEl) {
    const minHeight = document.body.offsetHeight;
    document.body.style.minHeight = minHeight + 'px';

    hideEl.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    hideEl.style.opacity = '0';
    hideEl.style.transform = 'translateY(5px)';
    setTimeout(() => {
        hideEl.style.display = 'none';
        
        showEl.style.transition = 'none';
        showEl.style.opacity = '0';
        showEl.style.transform = 'translateY(-5px)';
        showEl.style.display = 'block';
        
        void showEl.offsetWidth;

        showEl.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        showEl.style.opacity = '1';
        showEl.style.transform = 'translateY(0)';

        setTimeout(() => {
            document.body.style.minHeight = '';
        }, 200);
    }, 200);
}

let isSettingsView = false;
elements.settingsBtn.addEventListener("click", () => {
  if (!isSettingsView) {
      isSettingsView = true;
      animateViewTransition(elements.mainView, elements.settingsView);
  }
});

elements.settingsBack?.addEventListener("click", () => {
  if (isSettingsView) {
      isSettingsView = false;
      animateViewTransition(elements.settingsView, elements.mainView);
  }
});

// Import / Export toggles
if (elements.btnExportMenu && elements.exportOptions) {
    elements.btnExportMenu.addEventListener('click', () => {
        if (elements.exportOptions.style.maxHeight && elements.exportOptions.style.maxHeight !== '0px') {
            elements.exportOptions.style.maxHeight = '0px';
            elements.exportOptions.style.marginTop = '0px';
        } else {
            elements.exportOptions.style.maxHeight = '100px';
            elements.exportOptions.style.marginTop = '10px';
            if (elements.importOptions) {
                elements.importOptions.style.maxHeight = '0px';
                elements.importOptions.style.marginTop = '0px';
            }
        }
    });
}

if (elements.btnImportMenu && elements.importOptions) {
    elements.btnImportMenu.addEventListener('click', () => {
        if (elements.importOptions.style.maxHeight && elements.importOptions.style.maxHeight !== '0px') {
            elements.importOptions.style.maxHeight = '0px';
            elements.importOptions.style.marginTop = '0px';
        } else {
            elements.importOptions.style.maxHeight = '100px';
            elements.importOptions.style.marginTop = '10px';
            if (elements.exportOptions) {
                elements.exportOptions.style.maxHeight = '0px';
                elements.exportOptions.style.marginTop = '0px';
            }
        }
    });
}

function sendMessage(action, payload = {}) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage({ action, payload }, (response) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
        return;
      }
      if (!response?.ok) {
        reject(new Error(response?.error || "Erreur inconnue"));
        return;
      }
      resolve(response.data);
    });
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sortApplications(items) {
  const [criteria, direction] = elements.sortSelect.value.split("-");
  const copy = [...items];
  copy.sort((a, b) => {
    if (criteria === "date") {
      const left = a.date || "";
      const right = b.date || "";
      return direction === "asc" ? left.localeCompare(right) : right.localeCompare(left);
    }
    const left = (a.entreprise || "").toLowerCase();
    const right = (b.entreprise || "").toLowerCase();
    return direction === "asc" ? left.localeCompare(right) : right.localeCompare(left);
  });
  return copy;
}

function applySearchAndSort() {
  const query = elements.searchInput.value.trim();
  let result = [...state.applications];

  if (query) {
    const fuse = new Fuse(result, {
      keys: ["entreprise", "poste"],
      threshold: 0.35,
      ignoreLocation: true
    });
    result = fuse.search(query).map((entry) => entry.item);
  }

  state.filteredApplications = sortApplications(result);
  renderTable();
}

function statusSelectHtml(id, selectedStatus) {
  const options = STATUS_OPTIONS.map((status) => {
    const selected = status === selectedStatus ? "selected" : "";
    const label = t(statusKeys[status]);
    return `<option value="${escapeHtml(status)}" ${selected}>${escapeHtml(label)}</option>`;
  }).join("");
  return `<select class="status-select" data-id="${id}" data-role="status">${options}</select>`;
}

function renderTable() {
  if (state.filteredApplications.length === 0) {
    elements.tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">${t("noData")}</td>
      </tr>
    `;
    return;
  }

  elements.tbody.innerHTML = state.filteredApplications
    .map(
      (item) => `
      <tr>
        <td>${item.id}</td>
        <td>${escapeHtml(item.entreprise)}</td>
        <td>${escapeHtml(item.poste)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td>${item.ldm_requise ? "✓" : "-"}</td>
        <td>${statusSelectHtml(item.id, item.statut)}</td>
        <td>
          <button class="action-btn" title="Modifier" data-id="${item.id}" data-role="edit">✏️</button>
          <button class="action-btn delete-btn" title="Supprimer" data-id="${item.id}" data-role="delete">🗑️</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function updateStats() {
  const total = state.applications.length;
  const envoye = state.applications.filter((item) => item.statut === "Envoyé").length;
  const entretien = state.applications.filter((item) => item.statut === "Entretien").length;
  const relance = state.applications.filter((item) => item.statut === "Relancé").length;

  elements.statTotal.textContent = String(total);
  elements.statEnvoye.textContent = String(envoye);
  elements.statEntretien.textContent = String(entretien);
  elements.statRelance.textContent = String(relance);
}

function resetForm() {
  state.editingId = null;
  elements.entrepriseInput.value = "";
  elements.posteInput.value = "";
  elements.dateInput.value = new Date().toISOString().slice(0, 10);
  elements.urlInput.value = "";
  elements.ldmInput.checked = false;
  elements.statutInput.value = "Envoyé";
}

function openForm(item = null) {
  elements.formSection.classList.remove("hidden");
  if (!item) {
    resetForm();
    return;
  }

  state.editingId = item.id;
  elements.entrepriseInput.value = item.entreprise || "";
  elements.posteInput.value = item.poste || "";
  elements.dateInput.value = item.date || new Date().toISOString().slice(0, 10);
  elements.urlInput.value = item.url || "";
  elements.ldmInput.checked = Boolean(item.ldm_requise);
  elements.statutInput.value = item.statut || "Envoyé";
}

function closeForm() {
  elements.formSection.classList.add("hidden");
  resetForm();
}

async function loadApplications() {
  state.applications = await sendMessage("GET_APPLICATIONS");
  applySearchAndSort();
  updateStats();
}

function collectFormPayload() {
  return {
    entreprise: elements.entrepriseInput.value.trim(),
    poste: elements.posteInput.value.trim(),
    date: elements.dateInput.value,
    url: elements.urlInput.value.trim(),
    ldm_requise: elements.ldmInput.checked,
    statut: elements.statutInput.value,
    recap: {
      experience: "Non précisé",
      periode: "Non précisé",
      lieu: "Non précisé",
      etudes: "Non précisé",
      salaire: "Non précisé",
      technologies: []
    }
  };
}

function exportToExcel() {
  const rows = state.filteredApplications.map((item) => ({
    ID: item.id,
    Entreprise: item.entreprise,
    Poste: item.poste,
    Date: item.date,
    URL: item.url,
    LDM_requise: item.ldm_requise ? "Oui" : "Non",
    Suivi: item.statut,
    Experience: item.recap?.experience || "Non précisé",
    Periode: item.recap?.periode || "Non précisé",
    Lieu: item.recap?.lieu || "Non précisé",
    Etudes: item.recap?.etudes || "Non précisé",
    Salaire: item.recap?.salaire || "Non précisé",
    Technologies: (item.recap?.technologies || []).join(" | ")
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Candidatures");

  worksheet["!cols"] = [
    { wch: 8 }, { wch: 24 }, { wch: 30 }, { wch: 14 },
    { wch: 48 }, { wch: 14 }, { wch: 14 }, { wch: 18 },
    { wch: 20 }, { wch: 16 }, { wch: 18 }, { wch: 18 }, { wch: 30 }
  ];

  XLSX.writeFile(workbook, "jobtracker-candidatures.xlsx");
}

function exportToCsv() {
  const headers = [
    "id", "entreprise", "poste", "date", "url", "ldm_requise", "statut",
    "experience", "periode", "lieu", "etudes", "salaire", "technologies"
  ];
  const rows = state.filteredApplications.map((item) => [
    item.id,
    item.entreprise,
    item.poste,
    item.date,
    item.url,
    item.ldm_requise ? "true" : "false",
    item.statut,
    item.recap?.experience || "Non précisé",
    item.recap?.periode || "Non précisé",
    item.recap?.lieu || "Non précisé",
    item.recap?.etudes || "Non précisé",
    item.recap?.salaire || "Non précisé",
    (item.recap?.technologies || []).join(" | ")
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "jobtracker-candidatures.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

elements.addBtn.addEventListener("click", () => openForm());
elements.cancelBtn.addEventListener("click", closeForm);
elements.searchInput.addEventListener("input", applySearchAndSort);
elements.sortSelect.addEventListener("change", applySearchAndSort);

elements.btnExportXlsx?.addEventListener("click", exportToExcel);
elements.btnExportCsv?.addEventListener("click", exportToCsv);

elements.btnExportJson?.addEventListener("click", () => {
    const data = {
        applications: state.applications,
        exportedAt: new Date().toISOString(),
        version: 1
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jobtracker-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

elements.btnImportJson?.addEventListener('click', () => {
    elements.importFileJson.click();
});

elements.importFileJson?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!confirm("Voulez-vous importer ces données ? Les doublons éventuels peuvent être créés.")) {
        elements.importFileJson.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = async (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            if (Array.isArray(data.applications)) {
                for (const app of data.applications) {
                    const payload = {
                        entreprise: app.entreprise,
                        poste: app.poste,
                        date: app.date,
                        url: app.url,
                        ldm_requise: app.ldm_requise,
                        statut: app.statut,
                        recap: app.recap || {
                            experience: "Non précisé",
                            periode: "Non précisé",
                            lieu: "Non précisé",
                            etudes: "Non précisé",
                            salaire: "Non précisé",
                            technologies: []
                        }
                    };
                    await sendMessage("ADD_APPLICATION", payload);
                }
                await loadApplications();
                alert('Import réussi !');
            }
        } catch (err) {
            console.error(err);
            alert('Erreur lors de l\'import: ' + err.message);
        }
        elements.importFileJson.value = '';
    };
    reader.readAsText(file);
});

elements.btnImportCsv?.addEventListener('click', () => {
    elements.importFileCsv.click();
});

elements.importFileCsv?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!confirm("Voulez-vous importer ces données ?")) {
        elements.importFileCsv.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = async (ev) => {
        const lines = ev.target.result.split('\n');
        if (lines.length > 1) {
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i];
                if (!line.trim()) continue;
                
                const row = [];
                let inQuotes = false;
                let cur = '';
                for (let j = 0; j < line.length; j++) {
                    const c = line[j];
                    if (c === '"') inQuotes = !inQuotes;
                    else if (c === ',' && !inQuotes) {
                        row.push(cur);
                        cur = '';
                    } else cur += c;
                }
                row.push(cur);
                
                const cols = row.map(v => v.replace(/^"|"$/g, '').replace(/""/g, '"'));
                if (cols.length >= 7 && cols[1].trim()) {
                    const payload = {
                        entreprise: cols[1],
                        poste: cols[2],
                        date: cols[3],
                        url: cols[4],
                        ldm_requise: cols[5] === 'true',
                        statut: cols[6],
                        recap: {
                            experience: cols[7] || "Non précisé",
                            periode: cols[8] || "Non précisé",
                            lieu: cols[9] || "Non précisé",
                            etudes: cols[10] || "Non précisé",
                            salaire: cols[11] || "Non précisé",
                            technologies: cols[12] ? cols[12].split(' | ') : []
                        }
                    };
                    await sendMessage("ADD_APPLICATION", payload);
                }
            }
            await loadApplications();
            alert('Import CSV réussi !');
        }
        elements.importFileCsv.value = '';
    };
    reader.readAsText(file);
});

elements.forceScrapeBtn.addEventListener("click", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      alert(t("errNoTab"));
      return;
    }

    const scrapeResponse = await chrome.tabs.sendMessage(tab.id, { action: "FORCE_SCRAPE" });
    if (!scrapeResponse?.ok || !scrapeResponse?.data) {
      alert(t("errScrape"));
      return;
    }

    await sendMessage("ADD_APPLICATION", scrapeResponse.data);
    await loadApplications();
  } catch (_error) {
    alert(t("errScrape"));
  }
});

elements.saveBtn.addEventListener("click", async () => {
  const payload = collectFormPayload();
  if (!payload.entreprise || !payload.poste) {
    alert(t("errMissing"));
    return;
  }

  if (state.editingId) {
    await sendMessage("UPDATE_APPLICATION", { id: state.editingId, ...payload });
  } else {
    await sendMessage("ADD_APPLICATION", payload);
  }

  await loadApplications();
  closeForm();
});

elements.tbody.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const role = target.dataset.role;
  const id = Number(target.dataset.id);
  if (!role || !id) return;

  if (role === "delete") {
    await sendMessage("DELETE_APPLICATION", { id });
    await loadApplications();
    return;
  }

  if (role === "edit") {
    const item = state.applications.find((entry) => entry.id === id);
    if (item) openForm(item);
  }
});

elements.tbody.addEventListener("change", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement)) return;
  if (target.dataset.role !== "status") return;

  const id = Number(target.dataset.id);
  const status = target.value;
  const item = state.applications.find((entry) => entry.id === id);
  if (!item) return;

  await sendMessage("UPDATE_APPLICATION", { ...item, statut: status });
  await loadApplications();
});

resetForm();
loadSettings().then(() => loadApplications()).catch((error) => {
  console.error(error);
});
