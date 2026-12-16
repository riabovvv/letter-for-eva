import { berlinDate } from "./dateUtils";
const memory = new Map();
const prefix = "eva-letter:";
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? memory.get(key);
  } catch {
    return memory.get(key);
  }
}
export function save(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {
    /* Private browsing fallback */
  }
}
export function today(key) {
  const record = read(key);
  return record?.day === berlinDate().day ? record : null;
}
export function saveChoice(activity, restaurantId = null) {
  save("draft", { day: berlinDate().day, activity, restaurantId });
}
