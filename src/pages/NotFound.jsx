import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="auth-page">
      <div className="card auth-card">
        <h2>404</h2>
        <p>This page does not exist.</p>
        <Link to="/">Back to home</Link>
      </div>
    </div>
  );
}
