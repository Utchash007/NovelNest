import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => (
  <div className="missing-page wrap">
    <img src="/Assets/reading-hill.png" alt="" fetchPriority="high" />
    <div>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you’re looking for doesn’t exist or has been moved.</p>
      <Link to="/" className="button">Go Home</Link>
    </div>
  </div>
);

export default NotFound;
