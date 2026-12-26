import { useLocation } from "react-router-dom";
import "./PageProgressBar.css";

function PageProgressBar() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="top-progress-bar" aria-hidden="true">
      <div className="top-progress-indicator" />
    </div>
  );
}

export default PageProgressBar;
