import { Download, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { useToast } from "../context/useToast.js";
import { compactNumber } from "../utils/format.js";
import { getInstalledApps, removeInstalledApp } from "../utils/storage.js";

export default function Installation() {
  const [installedApps, setInstalledApps] = useState(() => getInstalledApps());
  const [sort, setSort] = useState("");
  const toast = useToast();

  const sortedApps = useMemo(() => {
    const apps = [...installedApps];
    if (sort === "high-low") return apps.sort((a, b) => b.downloads - a.downloads);
    if (sort === "low-high") return apps.sort((a, b) => a.downloads - b.downloads);
    return apps;
  }, [installedApps, sort]);

  const uninstall = (app) => {
    setInstalledApps(removeInstalledApp(app.id));
    toast.show(`${app.title} uninstalled`);
  };

  return (
    <section className="page-section installation-page">
      <div className="container">
        <div className="section-title">
          <h1>Your Installed Apps</h1>
          <p>Explore All Trending Apps on the Market developed by us</p>
        </div>

        <div className="list-toolbar">
          <h2>{sortedApps.length} Apps Found</h2>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort apps by downloads">
            <option value="">Sort By Downloads</option>
            <option value="high-low">High-Low</option>
            <option value="low-high">Low-High</option>
          </select>
        </div>

        {sortedApps.length ? (
          <div className="installed-list">
            {sortedApps.map((app) => (
              <article className="installed-card" key={app.id}>
                <img src={app.image} alt={app.title} />
                <div>
                  <h3>{app.title}</h3>
                  <p>
                    <span className="green-text">
                      <Download size={14} /> {compactNumber(app.downloads)}
                    </span>
                    <span className="orange-text">
                      <Star size={14} fill="currentColor" /> {app.ratingAvg}
                    </span>
                    <span>{app.size} MB</span>
                  </p>
                </div>
                <button type="button" onClick={() => uninstall(app)}>
                  Uninstall
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No Installed Apps</h2>
            <p>Install apps from the details page and they will appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
