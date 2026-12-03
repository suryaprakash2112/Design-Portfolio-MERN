import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container section state-msg">
      <h1>404</h1>
      <p>That page doesn't exist.</p>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
