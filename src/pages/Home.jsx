import { Apple, Play } from "lucide-react";
import { Link } from "react-router";
import AppCard from "../components/AppCard.jsx";
import apps from "../data/apps.js";

export default function Home() {
  const topApps = apps.slice(0, 8);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <h1>
            We Build <span>Productive</span> Apps
          </h1>
          <p>
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="store-actions">
            <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
              <Play size={22} fill="currentColor" />
              Google Play
            </a>
            <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
              <Apple size={22} />
              App Store
            </a>
          </div>
          <img className="hero-phone" src="/assets/hero.png" alt="Productive app preview" />
        </div>
      </section>

      <section className="stats-band">
        <div className="container">
          <h2>Trusted By Millions, Built For You</h2>
          <div className="stats-grid">
            <article>
              <p>Total Downloads</p>
              <strong>29.6M</strong>
              <span>21% More Than Last Month</span>
            </article>
            <article>
              <p>Total Reviews</p>
              <strong>906K</strong>
              <span>46% More Than Last Month</span>
            </article>
            <article>
              <p>Active Apps</p>
              <strong>132+</strong>
              <span>31 More Will Launch</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-title">
            <h2>Trending Apps</h2>
            <p>Explore All Trending Apps on the Market developed by us</p>
          </div>
          <div className="apps-grid">
            {topApps.map((app) => (
              <AppCard app={app} key={app.id} />
            ))}
          </div>
          <div className="center-action">
            <Link className="primary-button" to="/apps">
              Show All
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
