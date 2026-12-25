import { Link } from "react-router-dom";
import { EMAIL, PRIVACY } from "@/site/links";
import "@/site/site.css";

const Footer = () => (
  <div className="site">
    <footer className="site-foot">
      <div>
        <strong>LA121 Consultants</strong>
        <br />
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <br />
        Monday to Friday, 9am to 6pm
      </div>
      <nav aria-label="More">
        <a href="https://tinyurl.com/la121channel">WhatsApp channel</a>
        <a href="https://linkedin.com/company/la121consultants">LinkedIn</a>
        <a href="https://instagram.com/la121consultants">Instagram</a>
        <a href="https://www.tiktok.com/@la121.consultants">TikTok</a>
        <Link to="/about">About</Link>
        <Link to="/ebooks">eBooks</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/partnership">For organisations</Link>
        <Link to="/websites">Website building</Link>
        <Link to="/auth">Sign in</Link>
        <a href={PRIVACY}>Privacy</a>
      </nav>
    </footer>
  </div>
);

export default Footer;
