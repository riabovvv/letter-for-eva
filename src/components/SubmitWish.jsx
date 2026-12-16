import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { sendWish, emailConfigured } from "../services/emailService";
import { berlinDate } from "../utils/dateUtils";
import { today, save } from "../utils/storageUtils";

let sending = false;
export default function SubmitWish({ activity, place, onBusy }) {
  const [stage, setStage] = useState("idle");
  const dialog = useRef(null);
  const navigate = useNavigate();
  const disabled = !emailConfigured || (activity.id === "restaurant" && !place);
  async function submit(confirmed = false) {
    if (sending || disabled) return;
    async function run() {
      if (!confirmed && today("last")?.accepted) {
        dialog.current?.showModal();
        return;
      }
      dialog.current?.close();
      setStage("sending");
      onBusy?.(true);
      const timestamp = berlinDate();
      try {
        await sendWish(activity, place, timestamp);
        save("last", {
          ...timestamp,
          activity: activity.id,
          restaurantId: place?.id ?? null,
          accepted: true,
        });
        navigate("/success", { replace: true });
      } catch {
        setStage("error");
      } finally {
        onBusy?.(false);
      }
    }
    sending = true;
    try {
      if (navigator.locks)
        await navigator.locks.request(
          "eva-wish",
          { ifAvailable: true },
          (lock) => lock && run(),
        );
      else await run();
    } finally {
      sending = false;
    }
  }
  return (
    <div className="submit-area">
      {!emailConfigured && (
        <p role="status">Саша ещё настраивает почту. Твой выбор сохранён.</p>
      )}
      {stage === "error" && (
        <p role="alert">
          Не получилось отправить твоё желание. Попробуй ещё раз, любимая.
        </p>
      )}
      <button
        className="primary"
        disabled={disabled || stage === "sending"}
        onClick={() => submit()}
      >
        <Mail className={stage === "sending" ? "flying" : ""} />
        <span aria-live="polite">
          {stage === "sending"
            ? "Отправляем твоё желание..."
            : stage === "error"
              ? "Попробовать ещё раз"
              : "Отправить Саше ♡"}
        </span>
      </button>
      <dialog ref={dialog} aria-labelledby="change-title">
        <h2 id="change-title">Ты хочешь изменить своё сегодняшнее желание?</h2>
        <button className="primary" onClick={() => submit(true)}>
          Да, отправить новое желание
        </button>
        <button className="back" onClick={() => dialog.current.close()}>
          Нет, оставить прежнее
        </button>
      </dialog>
    </div>
  );
}
