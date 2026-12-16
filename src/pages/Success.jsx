import { Navigate } from "react-router-dom";
import { today } from "../utils/storageUtils";
import { Back, Sheet } from "../components/Stationery";
import Envelope from "../components/Envelope";
export default function Success() {
  if (!today("last")?.accepted)
    return <Navigate to="/" replace state={{ open: true }} />;
  return (
    <Sheet className="center">
      <div className="success-art">
        <Envelope />
        <span aria-hidden="true">♡　♡　♡</span>
      </div>
      <h1>Желание принято!</h1>
      <p>
        Твоё желание уже летит к Саше. А теперь просто доверься мне и жди нашего
        маленького приключения.
      </p>
      <p className="signature">Люблю тебя ♡</p>
      <p>До нашей следующей истории...</p>
      <Back to="/">Вернуться к письму</Back>
    </Sheet>
  );
}
