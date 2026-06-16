import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AppCard from "../components/AppCard.jsx";
import Loader from "../components/Loader.jsx";
import apps from "../data/apps.js";

export default function Apps() {
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!query) {
      setSearching(false);
      return;
    }

    setSearching(true);
    const timer = window.setTimeout(() => setSearching(false), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const filteredApps = useMemo(() => {
    return apps.filter((app) =>
      app.title.toLowerCase().includes(query.trim().toLowerCase()),
    );
  }, [query]);

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-title">
          <h1>Our All Applications</h1>
          <p>Explore All Apps on the Market developed by us. We code for Millions</p>
        </div>

        <div className="list-toolbar">
          <h2>({filteredApps.length}) Apps Found</h2>
          <label className="search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="search Apps"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        {searching ? (
          <Loader label="Searching apps" />
        ) : filteredApps.length ? (
          <div className="apps-grid">
            {filteredApps.map((app) => (
              <AppCard app={app} key={app.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No App Found</h2>
            <p>Try another app name or clear the search field.</p>
          </div>
        )}
      </div>
    </section>
  );
}
