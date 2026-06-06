const STORAGE_KEYS = {
  APPLICATIONS: "applications"
};

const DEFAULT_STATUS = "Envoyé";
const ALLOWED_STATUS = ["Envoyé", "En cours", "Relancé", "Entretien", "Négatif", "Positif"];

async function ensureStorageInitialized() {
  const current = await chrome.storage.local.get([STORAGE_KEYS.APPLICATIONS]);

  const patch = {};
  if (!Array.isArray(current[STORAGE_KEYS.APPLICATIONS])) {
    patch[STORAGE_KEYS.APPLICATIONS] = [];
  }

  if (Object.keys(patch).length > 0) {
    await chrome.storage.local.set(patch);
  }
}

function sanitizeStatus(status) {
  return ALLOWED_STATUS.includes(status) ? status : DEFAULT_STATUS;
}

function normalizeDate(date) {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }
  return new Date().toISOString().slice(0, 10);
}

function normalizeString(value, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function normalizeRecap(recap) {
  const safe = recap && typeof recap === "object" ? recap : {};
  return {
    experience: normalizeString(safe.experience, "Non précisé"),
    periode: normalizeString(safe.periode, "Non précisé"),
    lieu: normalizeString(safe.lieu, "Non précisé"),
    etudes: normalizeString(safe.etudes, "Non précisé"),
    salaire: normalizeString(safe.salaire, "Non précisé"),
    technologies: Array.isArray(safe.technologies)
      ? safe.technologies.filter((item) => typeof item === "string").slice(0, 10)
      : []
  };
}

async function getState() {
  await ensureStorageInitialized();
  const state = await chrome.storage.local.get([STORAGE_KEYS.APPLICATIONS]);
  const raw = Array.isArray(state[STORAGE_KEYS.APPLICATIONS]) ? state[STORAGE_KEYS.APPLICATIONS] : [];
  const reindexed = raw.map((item, index) => ({ ...item, id: index + 1 }));
  const idsAreConsistent = raw.every((item, index) => item?.id === index + 1);
  if (!idsAreConsistent) {
    await chrome.storage.local.set({ [STORAGE_KEYS.APPLICATIONS]: reindexed });
  }
  return { [STORAGE_KEYS.APPLICATIONS]: reindexed };
}

async function addApplication(payload) {
  const state = await getState();
  const applications = state[STORAGE_KEYS.APPLICATIONS];
  let nextId = applications.length + 1;

  const item = {
    id: nextId,
    entreprise: normalizeString(payload.entreprise, "Entreprise inconnue"),
    poste: normalizeString(payload.poste, "Poste non renseigne"),
    date: normalizeDate(payload.date),
    url: normalizeString(payload.url, ""),
    ldm_requise: Boolean(payload.ldm_requise),
    statut: sanitizeStatus(payload.statut),
    recap: normalizeRecap(payload.recap)
  };

  applications.push(item);
  await chrome.storage.local.set({ [STORAGE_KEYS.APPLICATIONS]: applications });

  return item;
}

async function updateApplication(payload) {
  const state = await getState();
  const applications = state[STORAGE_KEYS.APPLICATIONS];
  const targetId = Number(payload.id);
  const index = applications.findIndex((item) => item.id === targetId);
  if (index < 0) {
    throw new Error("Candidature introuvable");
  }

  const existing = applications[index];
  const updated = {
    ...existing,
    entreprise: normalizeString(payload.entreprise, existing.entreprise),
    poste: normalizeString(payload.poste, existing.poste),
    date: normalizeDate(payload.date || existing.date),
    url: normalizeString(payload.url, existing.url),
    ldm_requise:
      typeof payload.ldm_requise === "boolean" ? payload.ldm_requise : existing.ldm_requise,
    statut: sanitizeStatus(payload.statut || existing.statut),
    recap: normalizeRecap(payload.recap || existing.recap)
  };

  applications[index] = updated;
  await chrome.storage.local.set({ [STORAGE_KEYS.APPLICATIONS]: applications });
  return updated;
}

async function deleteApplication(payload) {
  const state = await getState();
  const applications = state[STORAGE_KEYS.APPLICATIONS];
  const targetId = Number(payload.id);
  const filtered = applications.filter((item) => item.id !== targetId);
  const reindexed = filtered.map((item, index) => ({ ...item, id: index + 1 }));
  await chrome.storage.local.set({ [STORAGE_KEYS.APPLICATIONS]: reindexed });
  return { deleted: filtered.length !== applications.length };
}

chrome.runtime.onInstalled.addListener(() => {
  ensureStorageInitialized().catch((error) => {
    console.error("Erreur d'initialisation storage:", error);
  });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  const action = message?.action;

  (async () => {
    switch (action) {
      case "GET_APPLICATIONS": {
        const state = await getState();
        sendResponse({ ok: true, data: state[STORAGE_KEYS.APPLICATIONS] });
        break;
      }
      case "ADD_APPLICATION": {
        const created = await addApplication(message.payload || {});
        sendResponse({ ok: true, data: created });
        break;
      }
      case "UPDATE_APPLICATION": {
        const updated = await updateApplication(message.payload || {});
        sendResponse({ ok: true, data: updated });
        break;
      }
      case "DELETE_APPLICATION": {
        const result = await deleteApplication(message.payload || {});
        sendResponse({ ok: true, data: result });
        break;
      }
      default:
        sendResponse({ ok: false, error: "Action non supportee" });
    }
  })().catch((error) => {
    sendResponse({ ok: false, error: error.message || "Erreur inconnue" });
  });

  return true;
});
