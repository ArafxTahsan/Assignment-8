import { Download, MessageSquareText, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { useToast } from "../context/useToast.js";
import apps from "../data/apps.js";
import { compactNumber } from "../utils/format.js";
import { isAppInstalled, saveInstalledApp } from "../utils/storage.js";
import NotFound from "./NotFound.jsx";

export default function AppDetails() {
  const { id } = useParams();
  const app = useMemo(() => apps.find((item) => item.id === Number(id)), [id]);
  const [installed, setInstalled] = useState(() => (app ? isAppInstalled(app.id) : false));
  const toast = useToast();

  if (!app) return <NotFound appMissing />;

  const installApp = () => {
    saveInstalledApp(app);
    setInstalled(true);
    toast.show(`${app.title} installed successfully`);
  };

  return (
    <section className="page-section details-page">
      <div className="container">
        <div className="details-hero">
          <div className="details-image">
            <img src={app.image} alt={app.title} />
          </div>
          <div className="details-info">
            <h1>{app.title}</h1>
            <p>
              Developed by <Link to="/apps">{app.companyName}</Link>
            </p>
            <div className="metric-row">
              <article>
                <Download className="green" size={38} />
                <span>Downloads</span>
                <strong>{compactNumber(app.downloads)}</strong>
              </article>
              <article>
                <Star className="orange" size={38} fill="currentColor" />
                <span>Average Ratings</span>
                <strong>{app.ratingAvg}</strong>
              </article>
              <article>
                <MessageSquareText className="purple" size={38} />
                <span>Total Reviews</span>
                <strong>{compactNumber(app.reviews)}</strong>
              </article>
            </div>
            <button
              className="install-button"
              type="button"
              disabled={installed}
              onClick={installApp}
            >
              {installed ? "Installed" : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>

        <div className="divider"></div>

        <section className="chart-section">
          <h2>Ratings</h2>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={[...app.ratings].reverse()} layout="vertical" margin={{ left: 8, right: 28 }}>
                <CartesianGrid strokeDasharray="0" horizontal={false} stroke="#e3e8ef" />
                <XAxis type="number" tick={{ fill: "#64748b" }} />
                <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#64748b" }} />
                <Bar dataKey="count" fill="#ff850f" radius={[0, 0, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="divider"></div>

        <section className="description-section">
          <h2>Description</h2>
          {app.description.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      </div>
    </section>
  );
}
