import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import TreeCard from "../components/TreeCard.jsx";
import Loader from "../components/Loader.jsx";
import SaplingShop from "../components/SaplingShop.jsx";
import { getTreesRequest, getSpeciesRequest } from "../api/trees.js";
import "./Trees.css";

export default function Trees() {
  const [trees, setTrees] = useState([]);
  const [species, setSpecies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    getSpeciesRequest().then(setSpecies).catch(() => setSpecies([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    const timeout = setTimeout(() => {
      getTreesRequest({ search, species: speciesFilter, status: statusFilter, limit: 24 })
        .then((data) => setTrees(data.trees))
        .catch(() =>
          setError(
            "Couldn't reach the tree catalog. Make sure the backend server is running and connected to MongoDB."
          )
        )
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, speciesFilter, statusFilter]);

  return (
    <div className="trees-page">
      <div className="trees-hero">
        <div className="container">
          <span className="eyebrow">The catalog</span>
          <h1>Find the tree that's waiting for you.</h1>
          <p>Filter by species or search a location to find a tree close to home.</p>
        </div>
      </div>

      <div className="container">
        <div className="trees-toolbar">
          <div className="trees-search">
            <FiSearch size={18} />
            <input
              type="text"
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={speciesFilter} onChange={(e) => setSpeciesFilter(e.target.value)}>
            <option value="all">All species</option>
            {species.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Any status</option>
            <option value="available">Available</option>
            <option value="adopted">Adopted</option>
            <option value="reserved">Reserved</option>
          </select>
        </div>

        {loading && <Loader label="Fetching trees" />}

        {!loading && error && <p className="trees-empty">{error}</p>}

        {!loading && !error && trees.length === 0 && (
          <p className="trees-empty">No trees match those filters yet. Try widening your search.</p>
        )}

        {!loading && !error && trees.length > 0 && (
          <div className="trees-grid">
            {trees.map((tree) => (
              <TreeCard key={tree._id} tree={tree} />
            ))}
          </div>
        )}

        <SaplingShop />
      </div>
    </div>
  );
}
