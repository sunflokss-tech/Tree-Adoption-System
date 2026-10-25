import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound">
      <span className="notfound__ring" aria-hidden="true" />
      <span className="eyebrow">404</span>
      <h1>This path doesn't lead to a tree.</h1>
      <p>The page you're looking for may have been moved or never existed.</p>
      <Link to="/" className="btn btn-primary">Back to the homepage</Link>
    </div>
  );
}
