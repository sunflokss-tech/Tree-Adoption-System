import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import RingStat from "../components/RingStat.jsx";
import TreeCard from "../components/TreeCard.jsx";
import { getTreesRequest, getImpactStatsRequest } from "../api/trees.js";
import "./Home.css";

const steps = [
  {
    n: "01",
    title: "Choose a tree",
    body: "Browse real trees growing in Mumbai's parks and forests, each with its own species, age and story.",
  },
  {
    n: "02",
    title: "Adopt & name it",
    body: "Pay a small yearly fee, dedicate the tree to someone, and receive a certificate with your tree's ring.",
  },
  {
    n: "03",
    title: "Watch it grow",
    body: "Track your tree's age, height and estimated CO2 absorbed from your dashboard, year after year.",
  },
];

export default function Home() {
  const [trees, setTrees] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getTreesRequest({ status: "available", limit: 3 })
      .then((data) => setTrees(data.trees))
      .catch(() => setTrees([]));

    getImpactStatsRequest()
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  return (
    <div className="home">
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">Tree Adoption Management System</span>
            <h1>
              A tree keeps its whole life story in its rings.
              <br />
              Adopt one, and follow yours.
            </h1>
            <p className="hero__lede">
              Root &amp; Ring connects you to a real, living tree growing somewhere
              in Mumbai. Sponsor its upkeep, name it after someone you love, and
              watch its age ring grow a little wider every year you renew.
            </p>
            <div className="hero__actions">
              <Link to="/trees" className="btn btn-primary">
                Browse trees to adopt
              </Link>
              <Link to="/about" className="btn btn-ghost">
                How it works
              </Link>
            </div>
          </div>

          <div className="hero__art" aria-hidden="true">
            <svg viewBox="0 0 360 360" className="ring-art">
              <circle cx="180" cy="180" r="150" className="ring-art__ring ring-art__ring--1" />
              <circle cx="180" cy="180" r="118" className="ring-art__ring ring-art__ring--2" />
              <circle cx="180" cy="180" r="88" className="ring-art__ring ring-art__ring--3" />
              <circle cx="180" cy="180" r="58" className="ring-art__ring ring-art__ring--4" />
              <circle cx="180" cy="180" r="30" className="ring-art__core" />
              <path
                d="M180 150 C 168 120, 150 108, 130 96 M180 140 C 195 112, 214 100, 236 90 M180 120 C 178 92, 186 70, 180 40"
                className="ring-art__branch"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ---------- IMPACT ---------- */}
      <section className="section impact">
        <div className="container impact__inner">
          <div className="impact__intro">
            <span className="eyebrow">Growth so far</span>
            <h2>Every adoption widens the ring.</h2>
          </div>
          <div className="impact__rings">
            <RingStat
              value={stats ? stats.totalTrees : "—"}
              label="Trees in the catalog"
              progress={1}
              color="var(--canopy-700)"
            />
            <RingStat
              value={stats ? stats.adoptedTrees : "—"}
              label="Trees adopted"
              progress={stats ? Math.min(stats.adoptedTrees / Math.max(stats.totalTrees, 1), 1) : 0.4}
              color="var(--amber-500)"
            />
            <RingStat
              value={stats ? stats.availableTrees : "—"}
              label="Still waiting for a home"
              progress={stats ? Math.min(stats.availableTrees / Math.max(stats.totalTrees, 1), 1) : 0.6}
              color="var(--bark-700)"
            />
            <RingStat
              value={stats ? `${stats.totalCo2PerYear}kg` : "—"}
              label="CO2 absorbed / year"
              progress={0.8}
              color="var(--moss-500)"
            />
          </div>
        </div>
      </section>

      {/* ---------- FEATURED TREES ---------- */}
      {trees.length > 0 && (
        <section className="section featured">
          <div className="container">
            <div className="featured__head">
              <div>
                <span className="eyebrow">Newly listed</span>
                <h2>Trees waiting to be adopted</h2>
              </div>
              <Link to="/trees" className="featured__link">
                View the full catalog <FiArrowUpRight />
              </Link>
            </div>
            <div className="featured__grid">
              {trees.map((tree) => (
                <TreeCard key={tree._id} tree={tree} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="section how">
        <div className="container">
          <span className="eyebrow">The process</span>
          <h2 className="how__title">From sapling to certificate, in three steps.</h2>
          <div className="how__grid">
            {steps.map((s) => (
              <div className="how__step" key={s.n}>
                <span className="how__num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- QUOTE ---------- */}
      <section className="quote">
        <div className="container quote__inner">
          <p>
            &ldquo;Root & Ring is a tree adoption platform that connects people with trees and encourages responsible tree care. Users can explore trees, adopt them, and contribute to a greener environment.&rdquo;
          </p>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section cta">
        <div className="container cta__inner">
          <h2>Your tree is already standing somewhere in the city.</h2>
          <p>It just doesn't have your name on it yet.</p>
          <Link to="/trees" className="btn btn-amber">
            Find your tree
          </Link>
        </div>
      </section>
    </div>
  );
}
