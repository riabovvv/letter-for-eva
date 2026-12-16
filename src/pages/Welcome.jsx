import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MailOpen, ArrowRight } from "lucide-react";
import Envelope from "../components/Envelope";
import { Sheet } from "../components/Stationery";
import { paragraphs } from "../data/letter";

export default function Welcome() {
  const location = useLocation();
  const navigate = useNavigate();
  const [opening, setOpening] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function open() {
    if (opening) return;
    setOpening(true);
    timer.current = setTimeout(
      () => {
        navigate("/", { replace: true, state: { open: true } });
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 780,
    );
  }
  if (location.state?.open)
    return (
      <Sheet>
        <h1>Любимая Ева,</h1>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="signature">С любовью, Саша ♡</p>
        <Link className="primary" to="/activities">
          Выбрать наше приключение ♡ <ArrowRight />
        </Link>
      </Sheet>
    );
  return (
    <Sheet className="cover">
      <h1>Для моей любимой Евы</h1>
      <Envelope onOpen={open} opening={opening} />
      <button className="primary" disabled={opening} onClick={open}>
        <MailOpen /> Нажми, чтобы открыть письмо
      </button>
      <p className="signature">От Саши ♡</p>
    </Sheet>
  );
}
