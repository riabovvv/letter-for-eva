export default function Envelope({ opening = false, onOpen }) {
  const contents = (
    <>
      <img
        src="/images/envelope.jpg"
        className="envelope-img"
        alt="Винтажный конверт с розой и сургучной печатью в форме сердца"
      />
      {opening && (
        <>
          <span className="slip" aria-hidden="true">Дорогая Ева!</span>
          <span className="lifting-flap" aria-hidden="true" />
          <span className="seal-lift" aria-hidden="true" />
        </>
      )}
    </>
  );
  return onOpen ? (
    <button
      className={"envelope " + (opening ? "opening" : "")}
      aria-label="Открыть письмо от Саши"
      onClick={onOpen}
      disabled={opening}
    >
      {contents}
    </button>
  ) : (
    <div className="envelope">{contents}</div>
  );
}
