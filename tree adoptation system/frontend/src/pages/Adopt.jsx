import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import { getTreeByIdRequest } from "../api/trees.js";
import { createOrderRequest, verifyAndAdoptRequest } from "../api/payments.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./Adopt.css";

export default function Adopt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [tree, setTree] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [durationYears, setDurationYears] = useState(1);
  const [certificateName, setCertificateName] = useState(user?.name || "");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getTreeByIdRequest(id)
      .then(setTree)
      .catch(() => setError("This tree couldn't be loaded."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!window.Razorpay) {
      setError("Payment could not load. Check your internet connection and try again.");
      return;
    }

    setSubmitting(true);
    try {
      // Step 1: ask our backend to open a Razorpay order for this amount
      const order = await createOrderRequest({ treeId: id, durationYears });

      // Step 2: open the Razorpay checkout popup
      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Root & Ring",
        description: `Adopting ${tree.name} for ${durationYears} year${durationYears > 1 ? "s" : ""}`,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },
        theme: { color: "#1f4b3f" },
        handler: async (response) => {
          // Step 3: on a successful payment, verify it server-side and
          // only then create the adoption record
          try {
            const adoption = await verifyAndAdoptRequest({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              treeId: id,
              durationYears,
              certificateName,
              message,
            });
            navigate("/dashboard", { state: { justAdopted: adoption.tree.name } });
          } catch (err) {
            setError(err.response?.data?.message || "Payment succeeded but the adoption couldn't be saved. Contact support with your payment ID.");
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });

      razorpay.on("payment.failed", () => {
        setError("The payment failed or was cancelled. No amount was charged - please try again.");
        setSubmitting(false);
      });

      razorpay.open();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong while starting the payment.");
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Preparing the adoption form" />;
  if (error && !tree) return <p className="trees-empty container">{error}</p>;
  if (!tree) return null;

  const total = tree.adoptionFee * durationYears;

  return (
    <div className="adopt-page">
      <div className="container adopt-grid">
        <form className="adopt-form card" onSubmit={handleSubmit}>
          <span className="eyebrow">Adoption details</span>
          <h1>Adopt {tree.name}</h1>
          <p className="adopt-form__sub">{tree.location}</p>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="field">
            <label htmlFor="certificateName">Name on the certificate</label>
            <input
              id="certificateName"
              type="text"
              required
              value={certificateName}
              onChange={(e) => setCertificateName(e.target.value)}
              placeholder="e.g. In memory of Grandma Leela"
            />
          </div>

          <div className="field">
            <label htmlFor="duration">Adoption length</label>
            <select id="duration" value={durationYears} onChange={(e) => setDurationYears(Number(e.target.value))}>
              <option value={1}>1 year</option>
              <option value={2}>2 years</option>
              <option value={3}>3 years</option>
              <option value={5}>5 years</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">Dedication message (optional)</label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Say a little about why you're adopting this tree..."
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Opening payment..." : `Pay ₹${total} & adopt`}
          </button>
          <p className="adopt-form__note">
            Payments run in Razorpay test mode - no real money is charged.
          </p>
        </form>

        <aside className="adopt-summary card">
          <img src={tree.image} alt={tree.name} />
          <div className="adopt-summary__body">
            <h3>{tree.name}</h3>
            <p>{tree.species} &middot; {tree.scientificName}</p>
            <div className="adopt-summary__row">
              <span>Fee per year</span>
              <strong>₹{tree.adoptionFee}</strong>
            </div>
            <div className="adopt-summary__row">
              <span>Duration</span>
              <strong>{durationYears} year{durationYears > 1 ? "s" : ""}</strong>
            </div>
            <div className="adopt-summary__row adopt-summary__total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
