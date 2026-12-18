// Academic demo only: all records and role checks are in the browser.
// No network fetches, backend, or external database are involved.
import {action, empty} from './accounts.mjs';

export const DATA_KEY = "nc-demo";
const ADMIN_PASSWORD = "NutriAdmin26";
let actor = ""; // per-tab session, intentionally cleared on refresh
let queue = Promise.resolve();

function readData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw === null) return empty();
    const data = JSON.parse(raw);
    if (!data || !["users", "events", "orders"].every(k=>Array.isArray(data[k]))) {
      throw new Error("Invalid storage");
    }
    return data;
  } catch {
    throw new Error("NutriCart could not read browser storage. Enable local storage or reset the site's NutriCart data.");
  }
}

async function execute(op, input) {
  if (op === "logout") { actor = ""; return {}; }
  const data = readData();
  if (!["register", "login"].includes(op) && (!actor || (actor !== "admin@nutricart.test" && !data.users.some(u=>u.email===actor)))) {
    actor = "";
    const error = new Error("Please log in again.");
    error.status = 401;
    throw error;
  }
  const result = await action(data, op, input, actor, ADMIN_PASSWORD);
  if (op !== "list") {
    try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); }
    catch { throw new Error("Could not save data. Browser storage is full or disabled."); }
  }
  if (op === "login") actor = result.email;
  return result;
}

export function localAction(op, input = {}) {
  const run = () => {
    // Serialize writes across tabs where the Web Locks API is supported.
    if (navigator.locks && location.protocol !== "file:") return navigator.locks.request("nutricart-local-data", () => execute(op,input));
    return execute(op,input);
  };
  const result = queue.then(run);
  queue = result.catch(()=>{});
  return result;
}
