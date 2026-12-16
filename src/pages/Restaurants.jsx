import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { activities } from "../data/activities";
import { restaurants } from "../data/restaurants";
import { saveChoice, today } from "../utils/storageUtils";
import { Back, Eyebrow, Sheet } from "../components/Stationery";
import SubmitWish from "../components/SubmitWish";

const dinner = activities.find((activity) => activity.id === "restaurant");

export default function Restaurants() {
  const [id, setId] = useState(() => today("draft")?.restaurantId);
  const [busy, setBusy] = useState(false);
  const selected = restaurants.find((place) => place.id === id);

  useEffect(() => {
    saveChoice(dinner.id, id);
  }, [id]);

  return (
    <Sheet>
      <Eyebrow>Хочу в ресторан</Eyebrow>
      <h1>Ужин для двоих</h1>
      <h2>Где мы проведём наш сегодняшний вечер?</h2>
      <p>
        Выбери место, которое тебе сегодня больше всего нравится, а я позабочусь
        обо всём остальном.
      </p>
      <fieldset className="cards" disabled={busy}>
        <legend className="sr-only">Выбрать ресторан</legend>
        {restaurants.map((place) => (
          <article key={place.id} className="place">
            <label>
              <input
                type="radio"
                name="restaurant"
                checked={place.id === id}
                onChange={() => setId(place.id)}
              />
              <span>
                <strong>{place.name}</strong>
                <small>
                  {place.location}
                  {place.price && " · " + place.price}
                </small>
              </span>
              <span className="choice">Хочу сюда ♡</span>
            </label>
            <a
              href={place.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Посмотреть на карте · " + place.name}
            >
              <MapPin size={16} /> Посмотреть на карте
            </a>
          </article>
        ))}
      </fieldset>
      <SubmitWish activity={dinner} place={selected} onBusy={setBusy} />
      <Back>Выбрать другое приключение</Back>
    </Sheet>
  );
}
