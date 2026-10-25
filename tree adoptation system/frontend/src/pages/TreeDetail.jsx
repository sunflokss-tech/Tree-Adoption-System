import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiMapPin, FiCalendar, FiTrendingUp, FiWind } from "react-icons/fi";
import Loader from "../components/Loader.jsx";
import { getTreeByIdRequest } from "../api/trees.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./TreeDetail.css";

export default function TreeDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [tree, setTree] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTreeByIdRequest(id)
      .then(setTree)
      .catch(() => setError("This tree couldn't be found. It may have been removed from the catalog."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Fetching this tree's story" />;
  if (error) return <p className="trees-empty container">{error}</p>;
  if (!tree) return null;

  const facts = [
    { icon: <FiCalendar />, label: "Age", value: `${tree.age} years` },
    { icon: <FiTrendingUp />, label: "Height", value: `${tree.height} m` },
    { icon: <FiWind />, label: "CO2 absorbed", value: `${tree.co2AbsorbedPerYear} kg / year` },
  ];

  return (
    <div className="tree-detail">
      <div className="container tree-detail__grid">
        <div className="tree-detail__media">
          <img src={tree.image} alt={tree.name} />
          <span className={`badge badge-${tree.status}`}>{tree.status}</span>
        </div>

        <div className="tree-detail__info">
          <span className="eyebrow">{tree.species}</span>
          <h1>{tree.name}</h1>
          <p className="tree-detail__scientific">{tree.scientificName}</p>
          <p className="tree-detail__location"><FiMapPin /> {tree.location}</p>

          <p className="tree-detail__desc">{tree.description}</p>

          <div className="tree-detail__facts">
            {facts.map((f) => (
              <div className="tree-detail__fact" key={f.label}>
                {f.icon}
                <div>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="tree-detail__adopt">
            <div>
              <span className="tree-detail__fee">₹{tree.adoptionFee}</span>
              <span className="tree-detail__feeLabel">per year of adoption</span>
            </div>

            {tree.status === "available" ? (
              user ? (
                <Link to={`/adopt/${tree._id}`} className="btn btn-primary">
                  Adopt this tree
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary">
                  Log in to adopt
                </Link>
              )
            ) : (
              <button className="btn btn-ghost" disabled>
                {tree.status === "adopted" ? "Already adopted" : "Currently reserved"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
