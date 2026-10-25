import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { FiMapPin, FiCalendar } from "react-icons/fi";
import Loader from "../components/Loader.jsx";
import { getMyAdoptionsRequest, cancelAdoptionRequest } from "../api/adoptions.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const justAdopted = location.state?.justAdopted;

  const load = () => {
    setLoading(true);
    getMyAdoptionsRequest()
      .then(setAdoptions)
      .catch(() => setError("Couldn't load your adoptions right now."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCancel = async (adoptionId) => {
    if (!window.confirm("Cancel this adoption? The tree will become available again.")) return;
    await cancelAdoptionRequest(adoptionId);
    load();
  };

  return (
    <div className="dashboard">
      <div className="container">
        <span className="eyebrow">My grove</span>
        <h1>Welcome back, {user?.name?.split(" ")[0]}.</h1>
        <p className="dashboard__sub">Here are the trees you're sponsoring right now.</p>

        {justAdopted && (
          <div className="alert alert-success">
            You've successfully adopted <strong>{justAdopted}</strong>! Its ring just got a little wider.
          </div>
        )}

        {loading && <Loader label="Gathering your trees" />}
        {!loading && error && <p className="trees-empty">{error}</p>}

        {!loading && !error && adoptions.filter((a) => a.tree).length === 0 && (
          <div className="dashboard__empty card">
            <h3>Your grove is empty for now.</h3>
            <p>Adopt your first tree and it'll show up here with its own growth record.</p>
            <Link to="/trees" className="btn btn-primary">Browse trees</Link>
          </div>
        )}

        {!loading && !error && adoptions.filter((a) => a.tree).length > 0 && (
          <div className="dashboard__grid">
            {adoptions
              .filter((a) => a.tree) // skip adoptions whose tree was later removed from the catalog
              .map((a) => (
              <div className="dashboard__card card" key={a._id}>
                <img src={a.tree.image} alt={a.tree.name} />
                <div className="dashboard__body">
                  <div className="dashboard__top">
                    <h3>{a.tree.name}</h3>
                    <span className={`badge badge-${a.status === "active" ? "available" : "reserved"}`}>
                      {a.status}
                    </span>
                  </div>
                  <p className="dashboard__location"><FiMapPin size={14} /> {a.tree.location}</p>
                  <p className="dashboard__cert">Certificate name: <strong>{a.certificateName}</strong></p>
                  {a.message && <p className="dashboard__msg">&ldquo;{a.message}&rdquo;</p>}
                  <p className="dashboard__dates">
                    <FiCalendar size={14} /> {new Date(a.startDate).toLocaleDateString()} &rarr; {new Date(a.endDate).toLocaleDateString()}
                  </p>
                  <div className="dashboard__footer">
                    <span>₹{a.totalAmount} total</span>
                    {a.status === "active" && (
                      <button className="dashboard__cancel" onClick={() => handleCancel(a._id)}>
                        Cancel adoption
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
