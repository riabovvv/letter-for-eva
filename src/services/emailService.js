import emailjs from "@emailjs/browser";

const {
  VITE_EMAILJS_SERVICE_ID: service,
  VITE_EMAILJS_TEMPLATE_ID: template,
  VITE_EMAILJS_PUBLIC_KEY: publicKey,
} = import.meta.env;
export const emailConfigured = Boolean(service && template && publicKey);

export async function sendWish(activity, place, timestamp) {
  if (!emailConfigured || (activity.id === "restaurant" && !place))
    throw new Error("Проверь настройки отправки.");
  const restaurant = activity.id === "restaurant" ? place : null;
  const response = await emailjs.send(
    service,
    template,
    {
      activity: activity.title,
      restaurant_details: restaurant
        ? `Ресторан: ${restaurant.name}\nСсылка на карту: ${restaurant.googleMapsUrl}`
        : "",
      // Keep older saved EmailJS templates compatible.
      show_restaurant: Boolean(restaurant),
      restaurant: restaurant?.name ?? "",
      google_maps_url: restaurant?.googleMapsUrl ?? "",
      date: timestamp.date,
      time: timestamp.time,
    },
    { publicKey, limitRate: { id: "eva-letter", throttle: 1500 } },
  );
  if (response.status !== 200) throw new Error("Отправка не подтверждена.");
}
