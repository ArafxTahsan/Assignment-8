import { Download, Star } from "lucide-react";
import { Link } from "react-router";
import { compactNumber } from "../utils/format.js";

export default function AppCard({ app }) {
  return (
    <Link className="app-card" to={`/apps/${app.id}`}>
      <div className="app-thumb">
        <img src={app.image} alt={app.title} />
      </div>
      <h3>{app.title}</h3>
      <div className="app-meta">
        <span className="pill downloads">
          <Download size={14} />
          {compactNumber(app.downloads)}
        </span>
        <span className="pill rating">
          <Star size={14} fill="currentColor" />
          {app.ratingAvg}
        </span>
      </div>
    </Link>
  );
}
