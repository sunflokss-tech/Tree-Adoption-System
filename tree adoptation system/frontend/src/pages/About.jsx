import { Link } from "react-router-dom";
import "./About.css";

const values = [
  {
    title: "One tree, one story",
    body: "Every listing is a specific, named tree with its own age, height and address, not an anonymous plot of land.",
  },
  {
    title: "Transparent upkeep",
    body: "Adoption fees go directly toward watering, guarding and monitoring the tree you sponsor.",
  },
  {
    title: "Built for the long term",
    body: "Certificates renew yearly so you can keep following the same tree for as long as you'd like.",
  },
];

export default function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="container about-hero__inner">
          <span className="eyebrow">Our story</span>
          <h1>We started Root &amp; Ring after counting the trees on one street.</h1>
          <p>
            Root & Ring is a tree adoption and management platform developed to encourage people to take an active role in protecting the environment. The website allows users to explore trees, adopt a tree, and learn more about their contribution to a greener and healthier community.

          </p>
        </div>
      </section>

      <section className="section about-values">
        <div className="container about-values__grid">
          {values.map((v) => (
            <div className="about-value" key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section about-cta">
        <div className="container about-cta__inner">
          <h2>Ready to put your name on a ring?</h2>
          <Link to="/trees" className="btn btn-amber">Browse the catalog</Link>
        </div>
      </section>
    </div>
  );
}
