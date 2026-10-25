import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiMinus, FiShoppingBag } from "react-icons/fi";
import { getSaplingsRequest } from "../api/saplings.js";
import { createSaplingOrderRequest, verifySaplingOrderRequest } from "../api/payments.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./SaplingShop.css";

// A standalone shop for buying saplings - completely independent of
// adopting a grown tree. Anyone with an account can buy just a sapling.
export default function SaplingShop() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [saplings, setSaplings] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getSaplingsRequest().then(setSaplings).catch(() => setSaplings([]));
  }, []);

  const changeQuantity = (saplingId, delta, max) => {
    setSuccess("");
    setQuantities((prev) => {
      const current = prev[saplingId] || 0;
      const next = Math.max(0, Math.min(max, current + delta));
      return { ...prev, [saplingId]: next };
    });
  };

  const selected = saplings
    .map((s) => ({ sapling: s, quantity: quantities[s._id] || 0 }))
    .filter((s) => s.quantity > 0);

  const total = selected.reduce((sum, s) => sum + s.sapling.price * s.quantity, 0);

  const handleBuy = async () => {
    setError("");
    setSuccess("");

    if (!user) {
      navigate("/login");
      return;
    }
    if (!window.Razorpay) {
      setError("Payment could not load. Check your internet connection and try again.");
      return;
    }
    if (selected.length === 0) return;

    setSubmitting(true);
    try {
      const items = selected.map((s) => ({ saplingId: s.sapling._id, quantity: s.quantity }));
      const order = await createSaplingOrderRequest({ items });

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Root & Ring",
        description: "Sapling order",
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },
        theme: { color: "#1f4b3f" },
        handler: async (response) => {
          try {
            await verifySaplingOrderRequest({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              items,
            });
            setSuccess("Order placed! Your saplings will be ready for pickup soon.");
            setQuantities({});
            getSaplingsRequest().then(setSaplings).catch(() => {});
          } catch (err) {
            setError(err.response?.data?.message || "Payment succeeded but the order couldn't be saved.");
          } finally {
            setSubmitting(false);
          }
        },
        modal: { ondismiss: () => setSubmitting(false) },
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

  if (saplings.length === 0) return null;

  return (
    <section className="sapling-shop">
      <div className="sapling-shop__head">
        <FiShoppingBag size={22} />
        <div>
          <span className="eyebrow">No adoption needed</span>
          <h2>Just want a sapling of your own?</h2>
          <p>Buy young saplings to plant at home - no tree adoption required.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="sapling-shop__grid">
        {saplings.map((s) => {
          const qty = quantities[s._id] || 0;
          return (
            <div className="sapling-shop__card" key={s._id}>
              <img src={s.image} alt={s.name} />
              <div className="sapling-shop__info">
                <h4>{s.name}</h4>
                <p>{s.species}</p>
                <span className="sapling-shop__price">₹{s.price} each</span>
              </div>
              <div className="sapling-shop__stepper">
                <button type="button" onClick={() => changeQuantity(s._id, -1, s.stockAvailable)} disabled={qty === 0}>
                  <FiMinus />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => changeQuantity(s._id, 1, s.stockAvailable)}
                  disabled={qty >= s.stockAvailable}
                >
                  <FiPlus />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="sapling-shop__footer">
        <span className="sapling-shop__total">
          {selected.length > 0 ? `Total: ₹${total}` : "Pick a quantity to get started"}
        </span>
        <button
          type="button"
          className="btn btn-amber"
          disabled={selected.length === 0 || submitting}
          onClick={handleBuy}
        >
          {submitting ? "Opening payment..." : user ? `Pay ₹${total} & buy` : "Log in to buy"}
        </button>
      </div>
    </section>
  );
}
