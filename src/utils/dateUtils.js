const zone = "Europe/Berlin";
export function berlinDate(now = new Date()) {
  const format = (locale, options) =>
    new Intl.DateTimeFormat(locale, { timeZone: zone, ...options }).format(now);
  return {
    day: format("sv-SE", { year: "numeric", month: "2-digit", day: "2-digit" }),
    date: format("ru-RU", { dateStyle: "long" }),
    time: format("ru-RU", { hour: "2-digit", minute: "2-digit" }),
  };
}
