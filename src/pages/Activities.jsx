import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { activities } from "../data/activities";
import { Back, Sheet } from "../components/Stationery";
import { today } from "../utils/storageUtils";

export default function Activities() {
  const draft = today("draft");
  return (
    <Sheet>
      <h1>Сегодня я хочу...</h1>
      <p>Выбирай, любимая.</p>
      <div className="cards">
        {activities.map((activity) => (
          <Link
            className={
              "activity" + (draft?.activity === activity.id ? " selected" : "")
            }
            key={activity.id}
            to={activity.id === "restaurant" ? "/restaurants" : "/confirm/" + activity.id}
          >
            <img src={activity.image} alt="" />
            <div>
              <h2>{activity.title}</h2>
              {activity.description && <p>{activity.description}</p>}
            </div>
            <ChevronRight size={19} />
          </Link>
        ))}
      </div>
      <p className="signature">Твои желания — мои планы.</p>
      <Back to="/">Вернуться к письму</Back>
    </Sheet>
  );
}
