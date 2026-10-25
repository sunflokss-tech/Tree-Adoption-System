import { Link } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import "./TreeCard.css";

const statusLabel = {
  available: "Ready to adopt",
  adopted: "Adopted",
  reserved: "Reserved",
};

export default function TreeCard({ tree, featured = false }) {
  return (
    <Link to={`/trees/${tree._id}`} className={`tree-card ${featured ? "tree-card--featured" : ""}`}>
      <div className="tree-card__media">
        <img src={tree.image} alt={tree.name} loading="lazy" />
        <span className={`badge badge-${tree.status}`}>{statusLabel[tree.status]}</span>
      </div>
      <div className="tree-card__body">
        <div className="tree-card__top">
          <h3>{tree.name}</h3>
          <span className="tree-card__fee">₹{tree.adoptionFee}<small>/yr</small></span>
        </div>
        <p className="tree-card__species">{tree.species} &middot; {tree.scientificName}</p>
        <p className="tree-card__location"><FiMapPin size={14} /> {tree.location}</p>
      </div>
    </Link>
  );
}
