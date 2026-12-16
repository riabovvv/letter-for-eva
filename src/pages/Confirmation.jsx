import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { activities } from "../data/activities";
import { Sheet, Back, Eyebrow } from "../components/Stationery";
import SubmitWish from "../components/SubmitWish";
import { saveChoice } from "../utils/storageUtils";
export default function Confirmation() {
  const { id } = useParams();
  const activity = activities.find((a) => a.id === id && a.result);
  useEffect(() => {
    if (activity) saveChoice(activity.id);
  }, [activity]);
  if (!activity) return <Navigate to="/" replace state={{ open: true }} />;
  return (
    <Sheet className="center">
      <Eyebrow>Значит, сегодня...</Eyebrow>
      <img className="vignette" src={activity.image} alt="" />
      <h1>{activity.result}</h1>
      <p>{activity.message}</p>
      <SubmitWish activity={activity} />
      <Back />
    </Sheet>
  );
}
