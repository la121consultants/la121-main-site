import { Link } from "react-router-dom";
import logo from "@/site/img/logo.webp";
import { CALENDLY } from "@/site/links";
import "@/site/site.css";

const Navbar = () => (
  <div className="site">
    <header className="site-head">
      <Link to="/" aria-label="LA121 home">
        <img src={logo} alt="LA121 Consultants, one to one" width={74} height={65} />
      </Link>
      <nav aria-label="Main">
        <Link to="/#services">CV revamp</Link>
        <Link to="/#work">Work experience</Link>
        <Link to="/advice">Advice</Link>
      </nav>
      <a href={CALENDLY} className="btn">Book a free consultation</a>
    </header>
  </div>
);

export default Navbar;
