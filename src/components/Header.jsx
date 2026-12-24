import { Link } from "react-router-dom";
import { LoginLink, NavA } from "./NavLinks";

export default function Header() {
  return (
    <header className="r-hd">
      <div className="w">
        <div className="r-top">
          <LoginLink>Login</LoginLink>
          <Link to="/" className="r-logo">
            <span className="r-mark">U</span>
            <span className="r-name">Umang Care</span>
            <small>FOUNDATION</small>
          </Link>
          <Link to="/campaigns" className="r-btn">
            Donate Now
          </Link>
        </div>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
      </div>
    </header>
  );
}
