import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./status-page.scss";

const StatusPage = ({
  code = "404",
  title,
  message,
  documentTitle,
  primaryAction,
  secondaryAction,
}) => {
  useEffect(() => {
    if (documentTitle) {
      document.title = documentTitle;
    }
  }, [documentTitle]);

  return (
    <section className="status-page" aria-labelledby="status-title">
      <div className="status-page__container">
        <p className="status-page__code">{code}</p>
        <h1 id="status-title" className="status-page__title">
          {title}
        </h1>
        <p className="status-page__message">{message}</p>

        <div className="status-page__actions">
          {primaryAction?.to ? (
            <Link to={primaryAction.to} className="status-page__button primary">
              {primaryAction.label}
            </Link>
          ) : null}

          {secondaryAction?.to ? (
            <Link to={secondaryAction.to} className="status-page__button secondary">
              {secondaryAction.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default StatusPage;
