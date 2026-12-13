import { Link } from "react-router-dom";
import { LEGAL, UPDATED } from "../lib/legal";

export default function Legal({ page }) {
  const data = LEGAL[page];
  if (!data) return null;

  return (
    <div className="legal-page">
      <div className="container narrow">
        <nav className="legal-crumb">
          <Link to="/">HoshiyarTech</Link> <span>/</span> <span>{data.title}</span>
        </nav>

        <h1>{data.title}</h1>
        <p className="legal-updated">Last updated: {UPDATED}</p>
        <p className="legal-intro">{data.intro}</p>

        <div className="legal-body">
          {data.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="legal-foot">
          <p>
            Questions? <Link to="/contact">Contact us</Link> or email{" "}
            <a href="mailto:info@hoshiyartech.in">info@hoshiyartech.in</a>.
          </p>
          <p className="legal-links">
            <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link> ·{" "}
            <Link to="/refund">Refund</Link> · <Link to="/license">License</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
