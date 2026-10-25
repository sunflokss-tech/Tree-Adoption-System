import "./Loader.css";

// A small ring-shaped spinner, matching the site's growth-ring motif
export default function Loader({ label = "Loading" }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <svg viewBox="0 0 50 50" className="loader__ring">
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4" className="loader__track" />
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4" className="loader__arc" />
      </svg>
      <span>{label}&hellip;</span>
    </div>
  );
}
