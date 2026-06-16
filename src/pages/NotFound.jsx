import { useNavigate } from "react-router";

export default function NotFound({ appMissing = false }) {
  const navigate = useNavigate();

  return (
    <section className="not-found page-section">
      <div className="container not-found-inner">
        <img
          src={appMissing ? "/assets/App-Error.png" : "/assets/error-404.png"}
          alt={appMissing ? "App not found" : "404 not found"}
        />
        <h1>{appMissing ? "OPPS!! APP NOT FOUND" : "Oops, page not found!"}</h1>
        <p>
          {appMissing
            ? "The App you are requesting is not found on our system. please try another apps"
            : "The page you are looking for is not available."}
        </p>
        <button className="primary-button" type="button" onClick={() => navigate(-1)}>
          Go Back!
        </button>
      </div>
    </section>
  );
}
