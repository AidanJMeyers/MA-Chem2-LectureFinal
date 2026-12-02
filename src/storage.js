// window.storage wrapper with localStorage fallback.
// Exposes async get/set/remove/keys; also provides loadAll(prefix) helper.
//
// All of Aidan's dashboards are served from the same origin
// (aidanjmeyers.github.io), so they share one localStorage. To keep this
// dashboard's progress separate, the localStorage fallback transparently
// namespaces every key with NS. Callers still use the standard
// `studyguide:*` schema.

const NS = 'chem2lecturefinal::';
const hasWindowStorage = typeof window !== 'undefined' && window.storage;

const backend = hasWindowStorage
  ? {
      get: async (k) => { try { return await window.storage.get(NS + k); } catch { return null; } },
      set: async (k, v) => { try { return await window.storage.set(NS + k, v); } catch { return null; } },
      remove: async (k) => { try { return await window.storage.remove(NS + k); } catch { return null; } },
      keys: async () => {
        try {
          const all = (await window.storage.keys?.()) ?? [];
          return all.filter((k) => k.startsWith(NS)).map((k) => k.slice(NS.length));
        } catch { return []; }
      }
    }
  : {
      get: async (k) => {
        try { const v = localStorage.getItem(NS + k); return v == null ? null : JSON.parse(v); }
        catch { return null; }
      },
      set: async (k, v) => { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch {} },
      remove: async (k) => { try { localStorage.removeItem(NS + k); } catch {} },
      keys: async () => {
        try {
          return Object.keys(localStorage).filter((k) => k.startsWith(NS)).map((k) => k.slice(NS.length));
        } catch { return []; }
      }
    };

export const storage = backend;

// Synchronous helpers for tiny UI prefs (active tab)
export const pref = {
  get: (k, d) => { try { return localStorage.getItem(NS + k) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(NS + k, v); } catch {} }
};

export async function loadAll(prefix) {
  const all = await storage.keys();
  const out = {};
  await Promise.all(
    all.filter((k) => k.startsWith(prefix)).map(async (k) => { out[k] = await storage.get(k); })
  );
  return out;
}

export async function resetAll() {
  const all = await storage.keys();
  await Promise.all(all.filter((k) => k.startsWith('studyguide:')).map((k) => storage.remove(k)));
}
