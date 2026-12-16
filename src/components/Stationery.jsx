import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export function Header() {
  return (
    <header className="mast">
      <Link className="brand" to="/">
        <Mail />
        Письмо для тебя
      </Link>
      <Link to="/activities">Приключения</Link>
    </header>
  );
}
export function Sheet({ children, className = "" }) {
  return <section className={"sheet " + className}>{children}</section>;
}
export function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}
export function Back({ to = "/activities", children = "Я передумала" }) {
  return (
    <Link
      className="back"
      to={to}
      state={to === "/" ? { open: true } : undefined}
    >
      ← {children}
    </Link>
  );
}
